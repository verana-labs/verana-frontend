'use client'

import { useChain } from '@cosmos-kit/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchAgentDelegations } from '@/hooks/useAgents'
import { useParticipant } from '@/hooks/useParticipant'
import { useVeranaChain } from '@/hooks/useVeranaChain'
import { fetchAgentResolution } from '@/lib/resolverClient'
import {
  AgentAdminError,
  adminApiEndpoint,
  cachedSession,
  getFlow,
  isFlowSettled,
  listValidatorFlows,
  openAgentSession,
  pickFlow,
  retryTarget,
  type VtFlow,
  validateFlow,
} from '@/lib/vs-agent-admin'
import type { Participant } from '@/ui/dataview/datasections/participant'

export type FlowRetryPhase = 'idle' | 'signing' | 'loading' | 'retrying' | 'polling'
export type RetryOutcome = 'none' | 'failed' | 'resolved' | 'pending'

export interface FeePayer {
  vsOperator: string
  withFeegrant: boolean
}

const POLL_INTERVAL_MS = 3_000
const POLL_MAX_ATTEMPTS = 40
const POLL_MAX_MISSES = 3

const isTransient = (cause: unknown) =>
  cause instanceof AgentAdminError &&
  (cause.code === 'TIMEOUT' || cause.code === 'UNREACHABLE' || (cause.status ?? 0) >= 500)

interface UseFlowRetryOptions {
  participant: Participant
  enabled: boolean
  viewerCorporationId?: number
  onFlowResolved?: () => void
}

export function useFlowRetry({ participant, enabled, viewerCorporationId, onFlowResolved }: UseFlowRetryOptions) {
  const veranaChain = useVeranaChain()
  const { address, isWalletConnected, chainWallet, signArbitrary } = useChain(veranaChain.chain_name)
  const validatorId = enabled ? (participant.validator_participant_id ?? undefined) : undefined
  const { participant: validator } = useParticipant(validatorId)
  const ownsValidator =
    validator !== null && viewerCorporationId !== undefined && validator.corporation_id === viewerCorporationId
  const validatorDid = ownsValidator ? validator.did : null

  const [endpoint, setEndpoint] = useState<string | null>(null)
  const [phase, setPhase] = useState<FlowRetryPhase>('idle')
  const [flow, setFlow] = useState<VtFlow | null | undefined>(undefined)
  const [error, setError] = useState<unknown>(null)
  const [outcome, setOutcome] = useState<RetryOutcome>('none')
  const [feePayer, setFeePayer] = useState<FeePayer | null>(null)
  const [connected, setConnected] = useState(false)
  const mounted = useRef(true)
  const onFlowResolvedRef = useRef(onFlowResolved)
  onFlowResolvedRef.current = onFlowResolved

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    setEndpoint(null)
    if (!validatorDid) return
    let cancelled = false
    fetchAgentResolution(validatorDid, ['ACTIVE'])
      .then((resolution) => {
        if (!cancelled) setEndpoint(adminApiEndpoint(resolution.services))
      })
      .catch(() => {
        if (!cancelled) setEndpoint(null)
      })
    return () => {
      cancelled = true
    }
  }, [validatorDid])

  const account = isWalletConnected ? address : undefined
  const applicantId = participant.id
  const role = participant.role
  const target = flow ? retryTarget(flow, role) : null
  const retryable = target !== null

  const scope = `${endpoint}|${account}|${applicantId}`
  const [seenScope, setSeenScope] = useState(scope)
  const scopeRef = useRef(scope)
  scopeRef.current = scope
  if (seenScope !== scope) {
    setSeenScope(scope)
    setFlow(undefined)
    setError(null)
    setOutcome('none')
    setPhase('idle')
    setConnected(false)
  }

  const stillIn = useCallback((from: string) => mounted.current && scopeRef.current === from, [])

  const fail = useCallback(
    (cause: unknown, from: string) => {
      if (!stillIn(from)) return
      setError(cause)
      if (cause instanceof AgentAdminError && cause.status === 401) setConnected(false)
    },
    [stillIn]
  )

  const readFlow = useCallback(async () => {
    if (!endpoint || !account) return null
    return pickFlow(await listValidatorFlows(endpoint, account, applicantId), role)
  }, [endpoint, account, applicantId, role])

  const loadFlows = useCallback(async () => {
    if (!endpoint || !account) return
    const from = scope
    setPhase('loading')
    setError(null)
    try {
      const next = await readFlow()
      if (stillIn(from)) setFlow(next)
    } catch (cause) {
      fail(cause, from)
    } finally {
      if (stillIn(from)) setPhase('idle')
    }
  }, [endpoint, account, scope, readFlow, stillIn, fail])

  useEffect(() => {
    if (!endpoint || !account || !cachedSession(endpoint, account)) return
    setConnected(true)
    void loadFlows()
  }, [endpoint, account, loadFlows])

  useEffect(() => {
    setFeePayer(null)
    if (!retryable || viewerCorporationId === undefined || !validatorId) return
    let cancelled = false
    fetchAgentDelegations(viewerCorporationId)
      .then(({ value }) => {
        const row = value.find((entry) => String(entry.participantId) === validatorId)
        if (!cancelled && row) setFeePayer({ vsOperator: row.vsOperator, withFeegrant: row.withFeegrant })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [retryable, viewerCorporationId, validatorId])

  const connect = useCallback(async () => {
    if (!endpoint) return
    if (!account) {
      setError(new AgentAdminError('WALLET_NOT_CONNECTED', 'Wallet is not connected'))
      return
    }
    const from = scope
    const walletSigner = chainWallet?.client?.signArbitrary
    setPhase('signing')
    setError(null)
    try {
      await openAgentSession(endpoint, account, typeof walletSigner === 'function' ? signArbitrary : undefined)
    } catch (cause) {
      if (stillIn(from)) {
        setError(cause)
        setPhase('idle')
      }
      return
    }
    if (!stillIn(from)) return
    setConnected(true)
    await loadFlows()
  }, [endpoint, account, scope, chainWallet, signArbitrary, stillIn, loadFlows])

  const poll = useCallback(
    async (start: VtFlow) => {
      if (!endpoint || !account) return
      const from = scope
      let current = start
      let misses = 0
      for (let attempt = 0; attempt < POLL_MAX_ATTEMPTS && !isFlowSettled(current, role); attempt++) {
        await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS))
        if (!stillIn(from)) return
        try {
          current = await getFlow(endpoint, account, current.participantSessionId)
          misses = 0
        } catch (cause) {
          if (!isTransient(cause) || ++misses >= POLL_MAX_MISSES) throw cause
          continue
        }
        if (!stillIn(from)) return
        setFlow(current)
      }
      const failedTx = current.validationTx?.status === 'FAILED' || current.issuanceTx?.status === 'FAILED'
      if (retryTarget(current, role)) setOutcome('failed')
      else if (!isFlowSettled(current, role)) setOutcome('pending')
      else setOutcome(failedTx ? 'none' : 'resolved')
      onFlowResolvedRef.current?.()
    },
    [endpoint, account, role, scope, stillIn]
  )

  const retry = useCallback(async () => {
    if (!endpoint || !account || !flow) return
    const from = scope
    setPhase('retrying')
    setError(null)
    setOutcome('none')
    try {
      const result = await validateFlow(endpoint, account, flow.participantSessionId)
      if (!stillIn(from)) return
      setFlow(result)
      if (retryTarget(result, role)) {
        setOutcome('failed')
        return
      }
      setPhase('polling')
      await poll(result)
    } catch (cause) {
      fail(cause, from)
      if (cause instanceof AgentAdminError && cause.status === 401) return
      const next = await readFlow().catch(() => undefined)
      if (next !== undefined && stillIn(from)) setFlow(next)
    } finally {
      if (stillIn(from)) setPhase('idle')
    }
  }, [endpoint, account, flow, role, scope, stillIn, poll, fail, readFlow])

  return {
    available: endpoint !== null,
    validator: ownsValidator ? { id: validator.id, did: validator.did } : null,
    endpoint,
    account,
    phase,
    flow,
    target,
    error,
    outcome,
    feePayer,
    connected,
    connect,
    reload: loadFlows,
    retry,
  }
}
