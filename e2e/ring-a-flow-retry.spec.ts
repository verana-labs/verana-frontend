import { expect, type Page, type Route, test } from '@playwright/test'
import en from '../app/i18n/dataview/en.json'
import { connectWallet } from './support/connect'
import { ACME_TRUST_DATA } from './support/corp-fixtures'
import {
  ACME_DID,
  HARNESS_ADDRESS,
  HARNESS_MNEMONIC,
  installCorporationStubs,
  seedActingCorporation,
} from './support/corp-stubs'

const SCHEMA_ID = 79
const ECOSYSTEM_ID = 13
const AGENT_DID = 'did:web:retry-agent.example'
const APPLICANT_DID = 'did:web:retry-applicant.example'
const ADMIN = 'https://retry-agent.example/admin'
const AGENT_ACCOUNT = 'verana1x46ezdcdgpy8q8d97yr5l9ugmu5dga7tkmrrpg'
const SESSION_ID = '7f3fa712-1ea1-479e-bc27-1cca52194b49'
const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'Content-Type,Authorization',
  'access-control-allow-methods': 'GET,POST,OPTIONS',
}

function participant(id: number, role: string, did: string, corporationId: number, validator: number | null) {
  return {
    id,
    schema_id: SCHEMA_ID,
    ecosystem_id: ECOSYSTEM_ID,
    role,
    did,
    corporation_id: corporationId,
    participant_state: role === 'HOLDER' ? 'INACTIVE' : 'ACTIVE',
    op_state: role === 'HOLDER' ? 'PENDING' : 'VALIDATED',
    validator_participant_id: validator,
    effective_from: '2026-12-07T10:00:00Z',
    effective_until: null,
    validation_fees: 0,
    issuance_fees: 0,
    verification_fees: 0,
    deposit: 0,
    corporation_available_actions: [],
    validator_available_actions: [],
    trust_data: { ...ACME_TRUST_DATA, did },
  }
}

const PARTICIPANTS = [
  participant(900, 'ECOSYSTEM', ACME_DID, ECOSYSTEM_ID, null),
  participant(901, 'ISSUER', AGENT_DID, ECOSYSTEM_ID, 900),
  participant(902, 'HOLDER', APPLICANT_DID, 99, 901),
]

function flowRecord(overrides: Record<string, unknown> = {}) {
  return {
    participantSessionId: SESSION_ID,
    flowState: 'VALIDATION_TX_FAILED',
    connectionState: 'ESTABLISHED',
    pendingAction: 'VALIDATOR',
    role: 'validator',
    applicantParticipantId: '902',
    validatorParticipantId: '901',
    validation: {
      decidedAt: '2026-12-07T20:00:00.000Z',
      submission: 'AGENT',
      tx: { status: 'FAILED', reason: 'INSUFFICIENT_FUNDS_AGENT', error: 'the agent account holds 1uvna' },
    },
    messages: [],
    updatedAt: '2026-12-07T20:00:00.000Z',
    ...overrides,
  }
}

function agentJson(route: Route, body: unknown, status = 200, headers: Record<string, string> = CORS) {
  return route.fulfill({
    status,
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
}

async function installSchema(page: Page, { adminService = true, operatorRecord = true } = {}) {
  await installCorporationStubs(page)
  await page.route(`**/v4/credential-schema/get/${SCHEMA_ID}`, (route) =>
    route.fulfill({
      json: {
        schema: {
          id: SCHEMA_ID,
          ecosystem_id: ECOSYSTEM_ID,
          json_schema: JSON.stringify({ title: 'Retry Schema', description: 'Retry fixture', type: 'object' }),
          issuer_grantor_validation_validity_period: 0,
          verifier_grantor_validation_validity_period: 0,
          issuer_validation_validity_period: 365,
          verifier_validation_validity_period: 365,
          holder_validation_validity_period: 365,
          issuer_onboarding_mode: 'ECOSYSTEM_ONBOARDING_PROCESS',
          verifier_onboarding_mode: 'OPEN',
          holder_onboarding_mode: 'ISSUER_ONBOARDING_PROCESS',
          pricing_asset_type: 'COIN',
          pricing_asset: 'uvna',
          digest_algorithm: 'sha384',
          title: 'Retry Schema',
          description: 'Retry fixture',
          archived: null,
        },
      },
    })
  )
  await page.route('**/v4/participant/list*', (route) => {
    const params = new URL(route.request().url()).searchParams
    const role = params.get('role')
    const validator = params.get('validator_participant_id')
    const participants = PARTICIPANTS.filter(
      (entry) => (!role || entry.role === role) && (!validator || String(entry.validator_participant_id) === validator)
    )
    return route.fulfill({ json: { participants } })
  })
  await page.route('**/v4/participant/get/*', (route) => {
    const id = Number(new URL(route.request().url()).pathname.split('/').pop())
    const entry = PARTICIPANTS.find((item) => item.id === id)
    return entry
      ? route.fulfill({ json: { participant: entry } })
      : route.fulfill({ status: 404, json: { error: 'not found', code: 404 } })
  })
  await page.route('**/v4/verifiable-trust/resolve', (route) => {
    const { did } = JSON.parse(route.request().postData() ?? '{}') as { did?: string }
    const services =
      did === AGENT_DID && adminService
        ? [{ id: `${AGENT_DID}#admin-api`, type: 'VsAgentAdminAPI', serviceEndpoint: ADMIN }]
        : []
    return route.fulfill({ json: { ...ACME_TRUST_DATA, did, services, participations: [], presentations: [] } })
  })
  await page.route('**/v4/delegation/vs-operator-authorizations*', (route) =>
    route.fulfill({
      json: {
        authorizations: operatorRecord
          ? [
              {
                id: 35,
                corporation_id: ECOSYSTEM_ID,
                vs_operator: AGENT_ACCOUNT,
                records: [
                  {
                    participant_id: 901,
                    msg_types: ['/verana.pp.v1.MsgSetParticipantOPToValidated'],
                    with_feegrant: false,
                  },
                ],
              },
            ]
          : [],
      },
    })
  )
}

interface AgentOptions {
  flowsStatus?: number
  cors?: boolean
  dropValidate?: boolean
}

async function installAgent(page: Page, opts: AgentOptions = {}) {
  const { flowsStatus = 200, cors = true, dropValidate = false } = opts
  const state = { validated: false, polls: 0, bearer: [] as string[] }
  await page.route(`${ADMIN}/**`, async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname.replace('/admin', '')
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors ? CORS : {} })
    if (!cors) {
      // Fulfilled routes skip the browser CORS check, so the CORS fetch aborts and only the probe, sent without Origin, gets an answer.
      if (!request.headers().origin) return route.fulfill({ status: 404, body: '' })
      return route.abort('failed')
    }
    const auth = request.headers().authorization
    if (auth) state.bearer.push(auth)
    if (path === '/v2/auth/challenge') {
      return agentJson(route, { nonce: 'nonce-1', expiresAt: '2099-01-01T00:00:00.000Z', audience: ADMIN }, 201)
    }
    if (path === '/v2/auth/token') {
      const body = request.postDataJSON() as Record<string, unknown>
      if (body.account !== HARNESS_ADDRESS || body.nonce !== 'nonce-1' || !body.pubKey || !body.signature) {
        return agentJson(route, { error: { code: 'UNAUTHENTICATED', message: 'bad exchange' } }, 401)
      }
      return agentJson(route, { token: 'token-1', expiresAt: '2099-01-01T00:00:00.000Z' }, 201)
    }
    if (auth !== 'Bearer token-1')
      return agentJson(route, { error: { code: 'UNAUTHENTICATED', message: 'no token' } }, 401)
    if (path === '/v2/vt/flows') {
      if (flowsStatus === 403) {
        return agentJson(route, { error: { code: 'FORBIDDEN', message: 'account not allowed' } }, 403)
      }
      const flow = state.validated
        ? flowRecord({
            flowState: 'VALIDATION_TX_SUBMITTED',
            pendingAction: 'CHAIN',
            validation: { decidedAt: '2026-12-07T20:00:00.000Z', submission: 'AGENT', tx: { status: 'SUBMITTED' } },
          })
        : flowRecord()
      return agentJson(route, { items: [flow], nextCursor: null })
    }
    if (path === `/v2/vt/flows/${SESSION_ID}/validate`) {
      state.validated = true
      if (dropValidate) return route.abort('failed')
      return agentJson(
        route,
        flowRecord({
          flowState: 'VALIDATION_TX_SUBMITTED',
          pendingAction: 'CHAIN',
          validation: {
            decidedAt: '2026-12-07T20:00:00.000Z',
            submission: 'AGENT',
            tx: { status: 'SUBMITTED', hash: 'AC15' },
          },
        })
      )
    }
    if (path === `/v2/vt/flows/${SESSION_ID}`) {
      state.polls++
      if (state.polls === 1) {
        return agentJson(route, { error: { code: 'SERVICE_UNAVAILABLE', message: 'restarting' } }, 503)
      }
      return agentJson(
        route,
        flowRecord({
          flowState: 'VALIDATED',
          pendingAction: 'AGENT',
          validation: {
            decidedAt: '2026-12-07T20:00:00.000Z',
            submission: 'AGENT',
            tx: { status: 'SUCCEEDED', hash: 'AC15' },
          },
        })
      )
    }
    return agentJson(route, { error: { code: 'NOT_FOUND', message: path } }, 404)
  })
  return state
}

async function openHolderCard(page: Page) {
  await seedActingCorporation(page, ECOSYSTEM_ID)
  await connectWallet(page, { mnemonic: HARNESS_MNEMONIC })
  await page.goto(`/participants/${SCHEMA_ID}`)
  const tree = page.getByRole('tree', { name: 'Participant Tree' })
  for (const name of ['Issuers', AGENT_DID, 'Holders']) {
    await tree
      .getByRole('treeitem', { name, exact: true })
      .getByRole('button', { name: 'Toggle' })
      .click({ timeout: 15_000 })
  }
  await tree.getByRole('treeitem', { name: APPLICANT_DID, exact: true }).click({ timeout: 15_000 })
  return page.getByTestId('participant-flow-retry')
}

test('the validator retries a failed agent transaction and rides out a 503 to success', async ({ page }) => {
  await installSchema(page)
  const agent = await installAgent(page)
  const panel = await openHolderCard(page)

  await panel.getByRole('button', { name: en['participantcard.retry.connect'] }).click({ timeout: 15_000 })
  await expect(panel).toContainText('INSUFFICIENT_FUNDS_AGENT', { timeout: 15_000 })
  await expect(panel).toContainText('the agent account holds 1uvna')
  await expect(panel).toContainText(AGENT_ACCOUNT)

  await panel.getByRole('button', { name: en['participantcard.retry.action'] }).click()
  const dialog = page.locator('[data-modal-action]')
  await expect(dialog).toContainText('The agent sends MsgSetParticipantOPToValidated again')
  await expect(dialog).toContainText(en['participantcard.retry.confirm.nosign'])
  await expect(dialog).toContainText(`The network fee is paid by the agent account ${AGENT_ACCOUNT}.`)
  await dialog.getByRole('button', { name: en['participantcard.retry.action'] }).click()

  await expect(panel).toContainText(en['participantcard.retry.succeeded'], { timeout: 20_000 })
  await expect(panel).toContainText('VALIDATED')
  expect(agent.validated).toBe(true)
  expect(agent.polls).toBeGreaterThan(1)
  expect(new Set(agent.bearer)).toEqual(new Set(['Bearer token-1']))
})

test('an account outside the agent allowlist is reported as a 403', async ({ page }) => {
  await installSchema(page)
  await installAgent(page, { flowsStatus: 403 })
  const panel = await openHolderCard(page)

  await panel.getByRole('button', { name: en['participantcard.retry.connect'] }).click({ timeout: 15_000 })
  await expect(panel).toContainText(`The agent refused ${HARNESS_ADDRESS}`, { timeout: 15_000 })
  await expect(panel).toContainText('FORBIDDEN: account not allowed')
  await expect(panel.getByRole('button', { name: en['participantcard.retry.action'] })).toHaveCount(0)
})

test('an agent that refuses cross-origin calls is reported as such', async ({ page }) => {
  await installSchema(page)
  await installAgent(page, { cors: false })
  const panel = await openHolderCard(page)

  await panel.getByRole('button', { name: en['participantcard.retry.connect'] }).click({ timeout: 15_000 })
  await expect(panel).toContainText('does not allow cross-origin requests', { timeout: 15_000 })
  await expect(panel).toContainText('CORS_BLOCKED')
})

test('a validator DID without a VsAgentAdminAPI service offers no retry', async ({ page }) => {
  await installSchema(page, { adminService: false })
  await installAgent(page)
  await openHolderCard(page)

  await expect(page.getByRole('heading', { name: 'Onboarding Process' })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('participant-flow-retry')).toHaveCount(0)
})

test('a retry call that drops reads the flow again instead of offering Retry on a stale state', async ({ page }) => {
  await installSchema(page, { operatorRecord: false })
  await installAgent(page, { dropValidate: true })
  const panel = await openHolderCard(page)

  await expect(panel).toContainText('validator Participant #901 (did:web:retry-agent.example)', { timeout: 15_000 })
  await panel.getByRole('button', { name: en['participantcard.retry.connect'] }).click()
  await expect(panel).toContainText(en['participantcard.retry.cause.INSUFFICIENT_FUNDS_AGENT.noaccount'], {
    timeout: 15_000,
  })
  await panel.getByRole('button', { name: en['participantcard.retry.action'] }).click()
  await page.locator('[data-modal-action]').getByRole('button', { name: en['participantcard.retry.action'] }).click()

  await expect(panel).toContainText('UNREACHABLE', { timeout: 15_000 })
  await expect(panel).toContainText('VALIDATION_TX_SUBMITTED')
  await expect(panel.getByRole('button', { name: en['participantcard.retry.action'] })).toHaveCount(0)
})
