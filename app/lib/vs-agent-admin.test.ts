import type { StdSignature } from '@cosmjs/amino'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  AgentAdminError,
  adminApiEndpoint,
  agentAdminBase,
  cachedSession,
  clearAgentSessions,
  isFlowSettled,
  listValidatorFlows,
  openAgentSession,
  parseFlow,
  pickFlow,
  retryTarget,
  type VtFlow,
  validateFlow,
} from '@/lib/vs-agent-admin'

const BASE = 'https://agent.example.org:8443'
const ACCOUNT = 'verana1account'
const SESSION_ID = '7f3fa712-1ea1-479e-bc27-1cca52194b49'
const SIGNATURE: StdSignature = {
  pub_key: { type: 'tendermint/PubKeySecp256k1', value: 'AhPubKeyBase64==' },
  signature: 'c2lnbmF0dXJl',
}

interface Call {
  url: string
  method: string
  headers: Record<string, string>
  body: unknown
  mode?: string
}

type Handler = (call: Call) => Response | Promise<Response>

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status })
}

function rawFlow(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    participantSessionId: SESSION_ID,
    flowState: 'VALIDATION_TX_FAILED',
    connectionState: 'ESTABLISHED',
    pendingAction: 'VALIDATOR',
    applicantParticipantId: '131',
    validatorParticipantId: '130',
    validation: {
      decidedAt: '2026-12-07T20:00:00.000Z',
      tx: { status: 'FAILED', reason: 'INSUFFICIENT_FUNDS_AGENT', error: 'the agent account holds 1uvna' },
    },
    updatedAt: '2026-12-07T20:00:00.000Z',
    ...overrides,
  }
}

function flow(overrides: Record<string, unknown> = {}): VtFlow {
  return parseFlow(rawFlow(overrides))
}

let calls: Call[] = []

function mockFetch(handler: Handler) {
  calls = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const call: Call = {
        url: input,
        method: init.method ?? 'GET',
        headers: (init.headers ?? {}) as Record<string, string>,
        body: typeof init.body === 'string' ? JSON.parse(init.body) : undefined,
        mode: init.mode,
      }
      calls.push(call)
      return handler(call)
    })
  )
}

function authHandler(next: Handler = () => json({ items: [], nextCursor: null })): Handler {
  return (call) => {
    if (call.url === `${BASE}/v2/auth/challenge`) {
      return json({ nonce: 'nonce-1', expiresAt: '2026-12-08T12:02:00.000Z', audience: BASE }, 201)
    }
    if (call.url === `${BASE}/v2/auth/token`) {
      return json({ token: 'token-1', expiresAt: new Date(Date.now() + 900_000).toISOString() }, 201)
    }
    return next(call)
  }
}

function signer() {
  return vi.fn(async () => SIGNATURE)
}

beforeEach(() => clearAgentSessions())
afterEach(() => vi.unstubAllGlobals())

describe('agentAdminBase', () => {
  it('accepts https and loopback http, strips the trailing slash', () => {
    expect(agentAdminBase(`${BASE}/`)).toBe(BASE)
    expect(agentAdminBase('http://localhost:3000')).toBe('http://localhost:3000')
  })

  it('refuses plain http, credentials, queries and non-URLs', () => {
    expect(agentAdminBase('http://agent.example.org')).toBeNull()
    expect(agentAdminBase('https://user:pw@agent.example.org')).toBeNull()
    expect(agentAdminBase('https://agent.example.org/?a=1')).toBeNull()
    expect(agentAdminBase('{"uri":"x"}')).toBeNull()
  })

  it('takes the first usable VsAgentAdminAPI service only', () => {
    expect(
      adminApiEndpoint([
        { type: 'DIDCommMessaging', serviceEndpoint: 'wss://agent.example.org' },
        { type: 'VsAgentAdminAPI', serviceEndpoint: 'http://agent.example.org' },
        { type: 'VsAgentAdminAPI', serviceEndpoint: BASE },
      ])
    ).toBe(BASE)
    expect(adminApiEndpoint([{ type: 'LinkedDomains', serviceEndpoint: BASE }])).toBeNull()
  })
})

describe('retryTarget', () => {
  it('offers SetParticipantOPToValidated for a failed validation tx waiting on the validator', () => {
    expect(retryTarget(flow(), 'ISSUER')?.msg).toBe('MsgSetParticipantOPToValidated')
  })

  it('offers CreateOrUpdateParticipantSession for a HOLDER in CRED_OFFERED with a failed issuance tx', () => {
    const offered = flow({ flowState: 'CRED_OFFERED', issuance: { tx: { status: 'FAILED', reason: 'TX_FAILED' } } })
    expect(retryTarget(offered, 'HOLDER')?.msg).toBe('MsgCreateOrUpdateParticipantSession')
    expect(retryTarget(offered, 'ISSUER')).toBeNull()
  })

  it('offers nothing when the agent repeats the failure itself', () => {
    expect(retryTarget(flow({ pendingAction: 'AGENT' }), 'ISSUER')).toBeNull()
  })

  it('prefers the retryable flow, then the latest one', () => {
    const done = flow({ flowState: 'VALIDATED', validation: null, updatedAt: '2026-12-09T00:00:00.000Z' })
    const failed = flow()
    expect(pickFlow([done, failed], 'ISSUER')).toBe(failed)
    expect(
      pickFlow(
        [failed, done].map((entry) => ({ ...entry, pendingAction: 'NONE' as const })),
        'ISSUER'
      )?.updatedAt
    ).toBe('2026-12-09T00:00:00.000Z')
    expect(pickFlow([], 'ISSUER')).toBeNull()
  })

  it('treats a submitted transaction as unsettled', () => {
    expect(
      isFlowSettled(
        flow({
          flowState: 'VALIDATION_TX_SUBMITTED',
          pendingAction: 'CHAIN',
          validation: { tx: { status: 'SUBMITTED' } },
        }),
        'ISSUER'
      )
    ).toBe(false)
    expect(
      isFlowSettled(
        flow({ flowState: 'VALIDATED', pendingAction: 'AGENT', validation: { tx: { status: 'SUCCEEDED' } } }),
        'ISSUER'
      )
    ).toBe(true)
    expect(isFlowSettled(flow(), 'ISSUER')).toBe(true)
  })
})

describe('openAgentSession', () => {
  it('signs the audience-bound payload and sends the token only to the agent origin', async () => {
    mockFetch(authHandler())
    const signArbitrary = signer()
    await openAgentSession(BASE, ACCOUNT, signArbitrary)
    await listValidatorFlows(BASE, ACCOUNT, '131')

    expect(signArbitrary).toHaveBeenCalledWith(ACCOUNT, `vs-agent-admin-auth:${BASE}:nonce-1`)
    expect(calls[1].body).toEqual({
      account: ACCOUNT,
      pubKey: SIGNATURE.pub_key.value,
      signature: SIGNATURE.signature,
      nonce: 'nonce-1',
    })
    expect(calls[2].url).toBe(`${BASE}/v2/vt/flows?role=validator&applicantParticipantId=131`)
    expect(calls[2].headers.authorization).toBe('Bearer token-1')
    expect(calls.every((call) => call.url.startsWith(BASE))).toBe(true)
    expect(calls.some((call) => 'x-acting-corporation' in call.headers)).toBe(false)
  })

  it('refuses to sign for another audience', async () => {
    mockFetch(() => json({ nonce: 'n', expiresAt: '2026-12-08T12:02:00.000Z', audience: 'https://other.example' }, 201))
    const signArbitrary = signer()
    await expect(openAgentSession(BASE, ACCOUNT, signArbitrary)).rejects.toMatchObject({ code: 'AUDIENCE_MISMATCH' })
    expect(signArbitrary).not.toHaveBeenCalled()
  })

  it('shares one signature between concurrent openings and reuses the token', async () => {
    mockFetch(authHandler())
    const signArbitrary = signer()
    await Promise.all([openAgentSession(BASE, ACCOUNT, signArbitrary), openAgentSession(BASE, ACCOUNT, signArbitrary)])
    await openAgentSession(BASE, ACCOUNT, signArbitrary)
    expect(signArbitrary).toHaveBeenCalledTimes(1)
    expect(cachedSession(BASE, 'verana1other')).toBeNull()
  })

  it('reports a wallet without message signing', async () => {
    mockFetch(authHandler())
    await expect(openAgentSession(BASE, ACCOUNT, undefined)).rejects.toMatchObject({
      code: 'SIGN_ARBITRARY_UNSUPPORTED',
    })
  })
})

describe('agent errors', () => {
  it('keeps the agent code and status, and drops the session on 401', async () => {
    mockFetch(authHandler(() => json({ error: { code: 'UNAUTHENTICATED', message: 'expired' } }, 401)))
    await openAgentSession(BASE, ACCOUNT, signer())
    await expect(listValidatorFlows(BASE, ACCOUNT, '131')).rejects.toMatchObject({
      code: 'UNAUTHENTICATED',
      status: 401,
    })
    expect(cachedSession(BASE, ACCOUNT)).toBeNull()
  })

  it('reports a 403 as FORBIDDEN', async () => {
    mockFetch(() => json({ error: { code: 'FORBIDDEN', message: 'not allowed' } }, 403))
    await expect(openAgentSession(BASE, ACCOUNT, signer())).rejects.toMatchObject({ code: 'FORBIDDEN', status: 403 })
  })

  it('tells a CORS refusal from an unreachable agent with a no-cors probe', async () => {
    mockFetch((call) => {
      if (call.mode === 'no-cors') return new Response(null, { status: 200 })
      throw new TypeError('Failed to fetch')
    })
    await expect(openAgentSession(BASE, ACCOUNT, signer())).rejects.toMatchObject({ code: 'CORS_BLOCKED' })

    mockFetch(() => {
      throw new TypeError('Failed to fetch')
    })
    await expect(openAgentSession(BASE, ACCOUNT, signer())).rejects.toMatchObject({ code: 'UNREACHABLE' })
  })

  it('reports a dropped call as UNREACHABLE once a session is held, without probing for CORS', async () => {
    mockFetch(authHandler())
    await openAgentSession(BASE, ACCOUNT, signer())
    mockFetch((call) => {
      if (call.mode === 'no-cors') return new Response(null, { status: 200 })
      throw new TypeError('Failed to fetch')
    })
    await expect(validateFlow(BASE, ACCOUNT, SESSION_ID)).rejects.toMatchObject({ code: 'UNREACHABLE' })
    expect(calls.some((call) => call.mode === 'no-cors')).toBe(false)
  })

  it('rejects a malformed flow record', async () => {
    mockFetch(authHandler(() => json({ items: [rawFlow({ pendingAction: 'SOMEONE' })], nextCursor: null })))
    await openAgentSession(BASE, ACCOUNT, signer())
    const error = await listValidatorFlows(BASE, ACCOUNT, '131').catch((cause: unknown) => cause)
    expect(error).toBeInstanceOf(AgentAdminError)
    expect(error).toMatchObject({ code: 'INVALID_RESPONSE' })
  })
})

describe('flows', () => {
  it('follows the cursor and keeps only the asked applicant', async () => {
    mockFetch(
      authHandler((call) =>
        call.url.includes('cursor=c2')
          ? json({ items: [rawFlow({ applicantParticipantId: '131', participantSessionId: 'b' })], nextCursor: null })
          : json({ items: [rawFlow(), rawFlow({ applicantParticipantId: '999' })], nextCursor: 'c2' })
      )
    )
    await openAgentSession(BASE, ACCOUNT, signer())
    const flows = await listValidatorFlows(BASE, ACCOUNT, '131')
    expect(flows.map((entry) => entry.participantSessionId)).toEqual([SESSION_ID, 'b'])
  })

  it('posts an empty body to validate and returns the record', async () => {
    mockFetch(authHandler(() => json(rawFlow({ flowState: 'VALIDATION_TX_SUBMITTED', pendingAction: 'CHAIN' }))))
    await openAgentSession(BASE, ACCOUNT, signer())
    const result = await validateFlow(BASE, ACCOUNT, SESSION_ID)
    const call = calls[calls.length - 1]
    expect(call.method).toBe('POST')
    expect(call.url).toBe(`${BASE}/v2/vt/flows/${SESSION_ID}/validate`)
    expect(call.body).toEqual({})
    expect(result.flowState).toBe('VALIDATION_TX_SUBMITTED')
  })

  it('needs a session before any flow call', async () => {
    mockFetch(() => json({}))
    await expect(validateFlow(BASE, ACCOUNT, SESSION_ID)).rejects.toMatchObject({ code: 'UNAUTHENTICATED' })
    expect(calls).toHaveLength(0)
  })
})
