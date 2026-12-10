import type { StdSignature } from '@cosmjs/amino'
import { indexerValidators } from '@/lib/indexer-json'

export const VS_AGENT_ADMIN_API_TYPE = 'VsAgentAdminAPI'

export type AgentAdminLocalErrorCode =
  | 'CORS_BLOCKED'
  | 'UNREACHABLE'
  | 'TIMEOUT'
  | 'AUDIENCE_MISMATCH'
  | 'INVALID_ENDPOINT'
  | 'INVALID_RESPONSE'
  | 'SIGN_ARBITRARY_UNSUPPORTED'
  | 'WALLET_NOT_CONNECTED'

export class AgentAdminError extends Error {
  readonly code: string
  readonly status: number | undefined

  constructor(code: string, message: string, status?: number) {
    super(message)
    this.name = 'AgentAdminError'
    this.code = code
    this.status = status
  }
}

export type FlowPendingAction = 'APPLICANT' | 'VALIDATOR' | 'AGENT' | 'CHAIN' | 'NONE'
export type FlowTxStatus = 'SUBMITTED' | 'SUCCEEDED' | 'FAILED'

export interface FlowTx {
  status: FlowTxStatus
  hash?: string
  reason?: string
  error?: string
}

export interface VtFlow {
  participantSessionId: string
  flowState: string
  connectionState: string
  pendingAction: FlowPendingAction
  applicantParticipantId?: string
  validatorParticipantId?: string
  validationTx?: FlowTx
  issuanceTx?: FlowTx
  errorMessage?: string
  updatedAt: string
}

export type RetriedMsg = 'MsgSetParticipantOPToValidated' | 'MsgCreateOrUpdateParticipantSession'

export interface RetryTarget {
  msg: RetriedMsg
  tx: FlowTx
}

export type SignArbitrary = (signer: string, data: string) => Promise<StdSignature>

interface AgentSession {
  account: string
  token: string
  expiresAt: number
}

const FETCH_TIMEOUT_MS = 15_000
const VALIDATE_TIMEOUT_MS = 90_000
const TOKEN_EXPIRY_MARGIN_MS = 10_000
const MAX_FLOW_PAGES = 5
const PENDING_ACTIONS: ReadonlySet<string> = new Set(['APPLICANT', 'VALIDATOR', 'AGENT', 'CHAIN', 'NONE'])
const TX_STATUSES: ReadonlySet<string> = new Set(['SUBMITTED', 'SUCCEEDED', 'FAILED'])
const LOOPBACK_HOSTS: ReadonlySet<string> = new Set(['localhost', '127.0.0.1', '[::1]'])

const { record, string, optionalString } = indexerValidators('VS Agent')

const sessions = new Map<string, AgentSession>()
const pendingSessions = new Map<string, Promise<AgentSession>>()

function trimSlashes(value: string): string {
  return value.replace(/\/+$/, '')
}

export function agentAdminBase(serviceEndpoint: string): string | null {
  let url: URL
  try {
    url = new URL(serviceEndpoint)
  } catch {
    return null
  }
  const secure = url.protocol === 'https:' || (url.protocol === 'http:' && LOOPBACK_HOSTS.has(url.hostname))
  if (!secure || url.username || url.password || url.search || url.hash) return null
  return trimSlashes(url.href)
}

export function adminApiEndpoint(services: readonly { type: string; serviceEndpoint: string }[]): string | null {
  for (const service of services) {
    if (service.type !== VS_AGENT_ADMIN_API_TYPE) continue
    const base = agentAdminBase(service.serviceEndpoint)
    if (base) return base
  }
  return null
}

function agentError(status: number, payload: unknown): AgentAdminError {
  const error = (payload as { error?: unknown } | null)?.error
  const { code, message } = typeof error === 'object' && error !== null ? (error as Record<string, unknown>) : {}
  return new AgentAdminError(
    typeof code === 'string' ? code : `HTTP_${status}`,
    typeof message === 'string' ? message : `The agent responded ${status}`,
    status
  )
}

async function reachableWithoutCors(url: string): Promise<boolean> {
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit' })
    return true
  } catch {
    return false
  }
}

interface AgentRequest {
  method?: 'GET' | 'POST'
  body?: unknown
  token?: string
  timeoutMs?: number
}

async function agentRequest<T>(
  base: string,
  path: string,
  parse: (payload: unknown) => T,
  init: AgentRequest = {}
): Promise<T> {
  const url = `${base}${path}`
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), init.timeoutMs ?? FETCH_TIMEOUT_MS)
  const headers: Record<string, string> = {}
  if (init.body !== undefined) headers['content-type'] = 'application/json'
  if (init.token) headers.authorization = `Bearer ${init.token}`

  let response: Response
  try {
    response = await fetch(url, {
      method: init.method ?? 'GET',
      headers,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      credentials: 'omit',
      cache: 'no-store',
      signal: controller.signal,
    })
  } catch (error) {
    if (controller.signal.aborted) throw new AgentAdminError('TIMEOUT', `No answer from ${base}`)
    // A CORS refusal and a network failure both surface as the same TypeError; an opaque no-cors probe tells them apart.
    if (!init.token && (await reachableWithoutCors(url))) {
      throw new AgentAdminError('CORS_BLOCKED', `${new URL(base).origin} does not allow cross-origin calls`)
    }
    throw new AgentAdminError('UNREACHABLE', error instanceof Error ? error.message : String(error))
  } finally {
    clearTimeout(timeoutId)
  }

  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    if (response.ok)
      throw new AgentAdminError('INVALID_RESPONSE', `The agent responded ${response.status} without JSON`)
  }
  if (!response.ok) throw agentError(response.status, payload)
  try {
    return parse(payload)
  } catch (error) {
    throw new AgentAdminError('INVALID_RESPONSE', error instanceof Error ? error.message : String(error))
  }
}

function parseTx(value: unknown, path: string): FlowTx | undefined {
  if (value === undefined || value === null) return undefined
  const tx = record(value, path)
  const status = string(tx.status, `${path}.status`)
  if (!TX_STATUSES.has(status)) throw new Error(`Invalid VS Agent response: ${path}.status`)
  return {
    status: status as FlowTxStatus,
    hash: optionalString(tx.hash ?? undefined, `${path}.hash`),
    reason: optionalString(tx.reason ?? undefined, `${path}.reason`),
    error: optionalString(tx.error ?? undefined, `${path}.error`),
  }
}

export function parseFlow(value: unknown, path = 'flow'): VtFlow {
  const flow = record(value, path)
  const pendingAction = string(flow.pendingAction, `${path}.pendingAction`)
  if (!PENDING_ACTIONS.has(pendingAction)) throw new Error(`Invalid VS Agent response: ${path}.pendingAction`)
  const validation = flow.validation == null ? undefined : record(flow.validation, `${path}.validation`)
  const issuance = flow.issuance == null ? undefined : record(flow.issuance, `${path}.issuance`)
  return {
    participantSessionId: string(flow.participantSessionId, `${path}.participantSessionId`),
    flowState: string(flow.flowState, `${path}.flowState`),
    connectionState: string(flow.connectionState, `${path}.connectionState`),
    pendingAction: pendingAction as FlowPendingAction,
    applicantParticipantId: optionalString(flow.applicantParticipantId ?? undefined, `${path}.applicantParticipantId`),
    validatorParticipantId: optionalString(flow.validatorParticipantId ?? undefined, `${path}.validatorParticipantId`),
    validationTx: parseTx(validation?.tx, `${path}.validation.tx`),
    issuanceTx: parseTx(issuance?.tx, `${path}.issuance.tx`),
    errorMessage: optionalString(flow.errorMessage ?? undefined, `${path}.errorMessage`),
    updatedAt: string(flow.updatedAt, `${path}.updatedAt`),
  }
}

function parseFlowPage(payload: unknown): { items: VtFlow[]; nextCursor: string | null } {
  const page = record(payload, 'page')
  if (!Array.isArray(page.items)) throw new Error('Invalid VS Agent response: page.items')
  return {
    items: page.items.map((item, index) => parseFlow(item, `page.items[${index}]`)),
    nextCursor: typeof page.nextCursor === 'string' && page.nextCursor ? page.nextCursor : null,
  }
}

export function retryTarget(flow: VtFlow, role: string): RetryTarget | null {
  if (flow.pendingAction !== 'VALIDATOR') return null
  if (flow.flowState === 'VALIDATION_TX_FAILED' && flow.validationTx?.status === 'FAILED') {
    return { msg: 'MsgSetParticipantOPToValidated', tx: flow.validationTx }
  }
  if (role === 'HOLDER' && flow.flowState === 'CRED_OFFERED' && flow.issuanceTx?.status === 'FAILED') {
    return { msg: 'MsgCreateOrUpdateParticipantSession', tx: flow.issuanceTx }
  }
  return null
}

export function pickFlow(flows: readonly VtFlow[], role: string): VtFlow | null {
  const sorted = [...flows].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
  return sorted.find((flow) => retryTarget(flow, role)) ?? sorted[0] ?? null
}

export function isFlowSettled(flow: VtFlow, role: string): boolean {
  if (retryTarget(flow, role)) return true
  if (flow.flowState === 'AWAITING_VALIDATION_TX' || flow.flowState === 'VALIDATION_TX_SUBMITTED') return false
  if (flow.validationTx?.status === 'SUBMITTED' || flow.issuanceTx?.status === 'SUBMITTED') return false
  return flow.pendingAction !== 'CHAIN'
}

export function cachedSession(base: string, account: string): AgentSession | null {
  const session = sessions.get(base)
  if (!session || session.account !== account) return null
  if (Date.now() + TOKEN_EXPIRY_MARGIN_MS >= session.expiresAt) return null
  return session
}

export function clearAgentSessions(): void {
  sessions.clear()
  pendingSessions.clear()
}

function parseChallenge(payload: unknown): { nonce: string; audience: string } {
  const challenge = record(payload, 'challenge')
  return {
    nonce: string(challenge.nonce, 'challenge.nonce'),
    audience: string(challenge.audience, 'challenge.audience'),
  }
}

function parseToken(payload: unknown): { token: string; expiresAt: number } {
  const token = record(payload, 'token')
  const expiresAt = Date.parse(string(token.expiresAt, 'token.expiresAt'))
  if (!Number.isFinite(expiresAt)) throw new Error('Invalid VS Agent response: token.expiresAt')
  return { token: string(token.token, 'token.token'), expiresAt }
}

async function runSession(base: string, account: string, signArbitrary: SignArbitrary): Promise<AgentSession> {
  const challenge = await agentRequest(base, '/v2/auth/challenge', parseChallenge, {
    method: 'POST',
    body: { account },
  })
  if (trimSlashes(challenge.audience) !== base) {
    throw new AgentAdminError('AUDIENCE_MISMATCH', `The agent asked to sign for ${challenge.audience}, not ${base}`)
  }
  let signature: StdSignature
  try {
    signature = await signArbitrary(account, `vs-agent-admin-auth:${challenge.audience}:${challenge.nonce}`)
  } catch (error) {
    if (error instanceof Error && /signArbitrary not implemented/.test(error.message)) {
      throw new AgentAdminError('SIGN_ARBITRARY_UNSUPPORTED', 'The wallet does not support message signing')
    }
    throw error
  }
  const token = await agentRequest(base, '/v2/auth/token', parseToken, {
    method: 'POST',
    body: { account, pubKey: signature.pub_key.value, signature: signature.signature, nonce: challenge.nonce },
  })
  const session = { account, token: token.token, expiresAt: token.expiresAt }
  sessions.set(base, session)
  return session
}

export function openAgentSession(
  base: string,
  account: string,
  signArbitrary: SignArbitrary | undefined
): Promise<AgentSession> {
  const cached = cachedSession(base, account)
  if (cached) return Promise.resolve(cached)
  if (typeof signArbitrary !== 'function') {
    return Promise.reject(
      new AgentAdminError('SIGN_ARBITRARY_UNSUPPORTED', 'The wallet does not support message signing')
    )
  }
  const key = `${base}|${account}`
  const pending = pendingSessions.get(key)
  if (pending) return pending
  const promise = runSession(base, account, signArbitrary).finally(() => pendingSessions.delete(key))
  pendingSessions.set(key, promise)
  return promise
}

async function withSession<T>(base: string, account: string, call: (token: string) => Promise<T>): Promise<T> {
  const session = cachedSession(base, account)
  if (!session) throw new AgentAdminError('UNAUTHENTICATED', 'No agent session')
  try {
    return await call(session.token)
  } catch (error) {
    if (error instanceof AgentAdminError && error.status === 401) sessions.delete(base)
    throw error
  }
}

export function listValidatorFlows(base: string, account: string, applicantParticipantId: string): Promise<VtFlow[]> {
  return withSession(base, account, async (token) => {
    const flows: VtFlow[] = []
    let cursor: string | null = null
    for (let page = 0; page < MAX_FLOW_PAGES; page++) {
      const query = new URLSearchParams({ role: 'validator', applicantParticipantId })
      if (cursor) query.set('cursor', cursor)
      const result = await agentRequest(base, `/v2/vt/flows?${query}`, parseFlowPage, { token })
      flows.push(...result.items.filter((flow) => flow.applicantParticipantId === applicantParticipantId))
      cursor = result.nextCursor
      if (!cursor) break
    }
    return flows
  })
}

export function getFlow(base: string, account: string, participantSessionId: string): Promise<VtFlow> {
  return withSession(base, account, (token) =>
    agentRequest(base, `/v2/vt/flows/${encodeURIComponent(participantSessionId)}`, (payload) => parseFlow(payload), {
      token,
    })
  )
}

export function validateFlow(base: string, account: string, participantSessionId: string): Promise<VtFlow> {
  return withSession(base, account, (token) =>
    agentRequest(
      base,
      `/v2/vt/flows/${encodeURIComponent(participantSessionId)}/validate`,
      (payload) => parseFlow(payload),
      { method: 'POST', body: {}, token, timeoutMs: VALIDATE_TIMEOUT_MS }
    )
  )
}
