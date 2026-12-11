'use client'

import { BotIcon, CircleCheckIcon, OctagonXIcon, RotateCwIcon, TriangleAlertIcon } from 'lucide-react'
import { useState } from 'react'
import { type FeePayer, useFlowRetry } from '@/hooks/useFlowRetry'
import { translate } from '@/i18n/dataview'
import { AgentAdminError, type RetryTarget, type VtFlow } from '@/lib/vs-agent-admin'
import { ModalAction } from '@/ui/common/modal-action'
import type { Participant } from '@/ui/dataview/datasections/participant'
import { Alert, AlertDescription, AlertTitle } from '@/ui/shadcn/alert'
import { Badge } from '@/ui/shadcn/badge'
import { Button } from '@/ui/shadcn/button'
import { Spinner } from '@/ui/shadcn/spinner'

const CAUSE_REASONS: ReadonlySet<string> = new Set([
  'INSUFFICIENT_FUNDS_AGENT',
  'INSUFFICIENT_FUNDS_CORPORATION',
  'FEEGRANT_EXHAUSTED',
  'FEEGRANT_EXPIRED',
  'AUTHORIZATION_EXPIRED',
])

const LOCAL_ERRORS: ReadonlySet<string> = new Set([
  'FORBIDDEN',
  'UNAUTHENTICATED',
  'CORS_BLOCKED',
  'UNREACHABLE',
  'TIMEOUT',
  'AUDIENCE_MISMATCH',
  'SIGN_ARBITRARY_UNSUPPORTED',
  'INVALID_RESPONSE',
])

function originOf(endpoint: string): string {
  return new URL(endpoint).host
}

function errorText(error: unknown, endpoint: string, account: string | undefined): { text: string; code: string } {
  if (!(error instanceof AgentAdminError)) {
    return {
      text: translate('participantcard.retry.error.generic'),
      code: error instanceof Error ? error.message : String(error),
    }
  }
  const values = { origin: originOf(endpoint), account: account ?? '' }
  const key =
    error.code === 'WALLET_NOT_CONNECTED'
      ? 'notification.msg.connectwallet'
      : LOCAL_ERRORS.has(error.code)
        ? `participantcard.retry.error.${error.code}`
        : 'participantcard.retry.error.generic'
  return { text: translate(key, values), code: `${error.code}: ${error.message}` }
}

function causeText(reason: string | undefined, feePayer: FeePayer | null): string | null {
  if (!reason || !CAUSE_REASONS.has(reason)) return null
  if (reason === 'INSUFFICIENT_FUNDS_AGENT' && !feePayer) {
    return translate('participantcard.retry.cause.INSUFFICIENT_FUNDS_AGENT.noaccount')
  }
  return translate(`participantcard.retry.cause.${reason}`, { account: feePayer?.vsOperator ?? '' })
}

function feeText(feePayer: FeePayer | null): string {
  if (!feePayer) return translate('participantcard.retry.confirm.fee.unknown')
  return translate(
    feePayer.withFeegrant ? 'participantcard.retry.confirm.fee.feegrant' : 'participantcard.retry.confirm.fee.agent',
    { account: feePayer.vsOperator }
  )
}

function FlowStatus({ flow }: { flow: VtFlow }) {
  const tx = flow.issuanceTx?.status === 'SUBMITTED' ? flow.issuanceTx : (flow.validationTx ?? flow.issuanceTx)
  return (
    <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
      <div className="flex items-center gap-1.5">
        <dt className="text-muted-foreground">{translate('participantcard.retry.flowstate')}</dt>
        <dd>
          <Badge variant="secondary" className="font-mono text-[11px]">
            {flow.flowState}
          </Badge>
        </dd>
      </div>
      {tx ? (
        <div className="flex items-center gap-1.5">
          <dt className="text-muted-foreground">{translate('participantcard.retry.txstatus')}</dt>
          <dd>
            <Badge variant="secondary" className="font-mono text-[11px]">
              {tx.status}
            </Badge>
          </dd>
        </div>
      ) : null}
    </dl>
  )
}

function FailedTx({
  target,
  feePayer,
  stillFailed,
}: {
  target: RetryTarget
  feePayer: FeePayer | null
  stillFailed: boolean
}) {
  const cause = causeText(target.tx.reason, feePayer)
  return (
    <Alert variant="destructive" className="mt-3">
      <OctagonXIcon aria-hidden="true" />
      <AlertTitle>
        {translate(stillFailed ? 'participantcard.retry.stillfailed' : 'participantcard.retry.failed', {
          msg: target.msg,
        })}
      </AlertTitle>
      <AlertDescription className="space-y-1.5">
        {target.tx.reason ? (
          <p>
            {translate('participantcard.retry.reason')}: <span className="font-mono">{target.tx.reason}</span>
          </p>
        ) : null}
        {target.tx.error ? <p className="font-mono text-xs break-all">{target.tx.error}</p> : null}
        {cause ? <p className="font-medium text-foreground">{cause}</p> : null}
      </AlertDescription>
    </Alert>
  )
}

type ParticipantFlowRetryProps = {
  participant: Participant
  enabled: boolean
  viewerCorporationId?: number
  onFlowResolved?: () => void
}

export function ParticipantFlowRetry({
  participant,
  enabled,
  viewerCorporationId,
  onFlowResolved,
}: ParticipantFlowRetryProps) {
  const retry = useFlowRetry({ participant, enabled, viewerCorporationId, onFlowResolved })
  const [confirming, setConfirming] = useState(false)
  if (!retry.available || !retry.endpoint) return null

  const { endpoint, phase, flow, target, error, feePayer, validator } = retry
  const busy = phase !== 'idle'
  const origin = originOf(endpoint)
  const failure = error ? errorText(error, endpoint, retry.account) : null
  const cause = target ? causeText(target.tx.reason, feePayer) : null

  return (
    <div
      className="mt-5 rounded-lg border bg-muted/30 p-4 [font-feature-settings:'calt'_0]"
      data-testid="participant-flow-retry"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-sm font-medium text-foreground">
          <BotIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          {translate('participantcard.retry.title')}
          <span className="font-mono text-xs font-normal text-muted-foreground">{origin}</span>
        </h4>
        {retry.connected && !busy ? (
          <Button variant="ghost" size="sm" onClick={() => void retry.reload()}>
            {translate('participantcard.retry.reload')}
          </Button>
        ) : null}
      </div>

      {!retry.connected && phase === 'idle' ? (
        <div className="mt-2 space-y-3">
          <p className="text-xs break-all text-muted-foreground">
            {translate('participantcard.retry.intro', {
              origin,
              validator: validator?.id ?? '',
              did: validator?.did ?? '',
            })}
          </p>
          <Button variant="outline" size="sm" onClick={() => void retry.connect()}>
            {translate('participantcard.retry.connect')}
          </Button>
        </div>
      ) : null}

      {busy ? (
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground" aria-live="polite">
          <Spinner aria-hidden="true" />
          {translate(`participantcard.retry.phase.${phase}`)}
        </p>
      ) : null}

      {flow === null && retry.connected && !busy ? (
        <p className="mt-2 text-xs text-muted-foreground">{translate('participantcard.retry.noflow')}</p>
      ) : null}

      {flow ? (
        <div className="mt-3">
          <FlowStatus flow={flow} />
          {flow.pendingAction === 'AGENT' &&
          (flow.validationTx?.status === 'FAILED' || flow.issuanceTx?.status === 'FAILED') ? (
            <p className="mt-2 text-xs text-muted-foreground">{translate('participantcard.retry.agentretries')}</p>
          ) : null}
          {retry.outcome === 'pending' && !busy ? (
            <p className="mt-2 text-xs text-muted-foreground" role="status">
              {translate('participantcard.retry.stillpending')}
            </p>
          ) : null}
          {retry.outcome === 'resolved' && !busy ? (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-success" role="status">
              <CircleCheckIcon aria-hidden="true" className="size-3.5" />
              {translate('participantcard.retry.succeeded')}
            </p>
          ) : null}
        </div>
      ) : null}

      {target ? (
        <>
          <FailedTx target={target} feePayer={feePayer} stillFailed={retry.outcome === 'failed'} />
          <Button
            size="sm"
            className="btn-action-confirm mt-3 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={busy}
            onClick={() => setConfirming(true)}
          >
            <RotateCwIcon aria-hidden="true" />
            {translate('participantcard.retry.action')}
          </Button>
        </>
      ) : null}

      {failure ? (
        <Alert variant="destructive" className="mt-3">
          <TriangleAlertIcon aria-hidden="true" />
          <AlertTitle>{failure.text}</AlertTitle>
          <AlertDescription>
            <p className="font-mono text-xs break-all">{failure.code}</p>
          </AlertDescription>
        </Alert>
      ) : null}

      <ModalAction
        titleKey="participantcard.retry.confirm.title"
        isActive={confirming && target !== null}
        onClose={() => setConfirming(false)}
      >
        {target ? (
          <div className="space-y-3 text-sm [font-feature-settings:'calt'_0]">
            <p>{translate('participantcard.retry.confirm.msg', { msg: target.msg })}</p>
            <p>{translate('participantcard.retry.confirm.nosign')}</p>
            <p className="text-muted-foreground">{feeText(feePayer)}</p>
            {cause ? (
              <Alert>
                <TriangleAlertIcon aria-hidden="true" />
                <AlertDescription>{cause}</AlertDescription>
              </Alert>
            ) : null}
            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button variant="outline" className="btn-action-cancel" onClick={() => setConfirming(false)}>
                {translate('txconfirm.cancel')}
              </Button>
              <Button
                className="btn-action-confirm"
                onClick={() => {
                  setConfirming(false)
                  void retry.retry()
                }}
              >
                <RotateCwIcon aria-hidden="true" />
                {translate('participantcard.retry.action')}
              </Button>
            </div>
          </div>
        ) : null}
      </ModalAction>
    </div>
  )
}
