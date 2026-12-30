import { useAction } from '../../core/action/index.js'
import { problemOf } from '../../core/errors/index.js'
import {
  PREMIUM_DURATIONS,
  SUSPENSION_DURATIONS,
  type DecideContentNoticeValues,
  type ClosePlayerReportsValues,
  type GrantPremiumValues,
  type SuspendPlayerValues,
} from './schema.js'

const useSuspension = () => useAction('put', '/api/admin/users/{userId}/suspension')
const useReinstatement = () => useAction('put', '/api/admin/users/{userId}/reinstatement')
const useReportsClosure = () => useAction('put', '/api/admin/users/{userId}/reports/closure')
const useReportResolution = () =>
  useAction('put', '/api/admin/user-report-threads/{threadId}/reports/{reportId}/resolution')

/**
 * Suspendre, puis clore ses signalements comme fondés, avec la même note : deux actions du serveur. Si seule la seconde
 * échoue, le joueur est suspendu et la promesse le dit (`reportsLeft`) au lieu de rejeter.
 */
export function useSuspendPlayer(userId: string) {
  const suspension = useSuspension()
  const closure = useReportsClosure()
  return async ({ reason, duration, note, closeReports }: SuspendPlayerValues): Promise<{ reportsLeft: boolean }> => {
    const durationHours = SUSPENSION_DURATIONS.find(({ value }) => value === duration)?.hours ?? null
    await suspension.mutateAsync({ path: { userId }, body: { reason, note: note || null, durationHours } })
    if (!closeReports) return { reportsLeft: false }
    return closure.mutateAsync({ path: { userId }, body: { outcome: 'RESOLVED', note: note || null } }).then(
      () => ({ reportsLeft: false }),
      () => ({ reportsLeft: true }),
    )
  }
}

export function useReinstatePlayer(userId: string) {
  const reinstatement = useReinstatement()
  return ({ note }: { note: string }) => reinstatement.mutateAsync({ path: { userId }, body: { note: note || null } })
}

/** Supprimer le compte d'un joueur, sans retour : jamais le sien ni celui d'un autre membre du staff (`actions` du dossier). */
export function useDeletePlayer(userId: string) {
  const deletion = useAction('delete', '/api/admin/users/{userId}')
  return () => deletion.mutateAsync({ path: { userId } })
}

/** Clore un signalement (`report`), ou tous ceux qui attendent sur ce joueur. */
export function useClosePlayerReports(userId: string, report?: { threadId: string; reportId: string }) {
  const closure = useReportsClosure()
  const resolution = useReportResolution()
  return ({ outcome, note }: ClosePlayerReportsValues) =>
    report
      ? resolution.mutateAsync({ path: report, body: { resolution: outcome, note: note || null } })
      : closure.mutateAsync({ path: { userId }, body: { outcome, note: note || null } })
}

/** Donner Premium à la main, sans paiement. Réservé au web : une app des stores ne donne aucun droit hors achat. */
export function useGrantPremium(userId: string) {
  const grant = useAction('put', '/api/admin/users/{userId}/premium')
  return ({ duration }: GrantPremiumValues) => {
    const durationDays = PREMIUM_DURATIONS.find(({ value }) => value === duration)?.days ?? null
    return grant.mutateAsync({ path: { userId }, body: { durationDays } })
  }
}

/** Retirer le droit en cours avant son terme, sur le web seulement lui aussi. */
export function useRevokePremium(userId: string) {
  const revocation = useAction('put', '/api/admin/users/{userId}/premium/revocation')
  return ({ note }: { note: string }) => revocation.mutateAsync({ path: { userId }, body: { note: note || null } })
}

/** Décider d'un contenu notifié : la décision garde une trace, elle ne retire rien elle-même. */
export function useDecideContentNotice(id: string) {
  const decision = useAction('post', '/api/admin/content-notices/{id}/decision')
  return (body: DecideContentNoticeValues) => decision.mutateAsync({ path: { id }, body })
}

/** Dire un bug traité : il quitte la file. */
export const useCloseBugReport = () => useAction('post', '/api/admin/bug-reports/{id}/close')

/** Purger tout de suite, avec les règles de la purge de chaque nuit. */
export const usePurgeStaffMedia = () => useAction('post', '/api/admin/media/purge-orphans')

/**
 * Supprimer une image stockée. Encore affichée, le serveur la refuse : la promesse le dit (`referenced`) pour demander un
 * second accord, et l'appel avec `force` l'efface quand même.
 */
export function useDeleteStaffMedia(key: string) {
  const deletion = useAction('delete', '/api/admin/media/objects')
  return ({ force = false }: { force?: boolean } = {}): Promise<'deleted' | 'referenced'> =>
    deletion.mutateAsync({ query: { key, force } }).then(
      () => 'deleted' as const,
      (error: unknown) => {
        if (!force && problemOf(error) === 'media:referenced') return 'referenced' as const
        throw error
      },
    )
}
