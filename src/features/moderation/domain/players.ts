import { formatDate, formatNumber } from '../../../core/i18n/format.js'
import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { PlayerReportReason } from '../../player/schema.js'
import type { SuspensionReason } from '../schema.js'
import type { ModerationPlayersFilters } from '../screens.js'
import type { AdminUserReportItem, AdminUserRow, PlayerReasonCount, UserPremium, UserSuspension } from '../types.js'

export type ModerationPlayerReports = 'all' | 'open' | 'closed'
export type ModerationPlayerState = 'all' | 'active' | 'suspended'
export type ModerationPlayerSort = NonNullable<ModerationPlayersFilters['sort']>

/** Filtres de Modération › Joueurs ; tout se cumule. */
export interface ModerationPlayerFilter {
  reports: ModerationPlayerReports
  /** Un motif au moins parmi ceux-ci ; vide, tous. */
  reasons: readonly PlayerReportReason[]
  state: ModerationPlayerState
  premium: boolean
  staff: boolean
}

/** Au départ, tous les joueurs de Joutio. */
export const NO_MODERATION_PLAYER_FILTER: ModerationPlayerFilter = {
  reports: 'all',
  reasons: [],
  state: 'all',
  premium: false,
  staff: false,
}

/** Les choix dans leur ordre, le premier par défaut, et ce que chacun demande au serveur. */
export const MODERATION_PLAYER_REPORTS: readonly {
  value: ModerationPlayerReports
  label: MessageKey
  query: Pick<ModerationPlayersFilters, 'reports'>
}[] = [
  { value: 'all', label: 'moderation.allPlayers', query: {} },
  { value: 'open', label: 'workshop.todo', query: { reports: 'OPEN' } },
  { value: 'closed', label: 'moderation.handled', query: { reports: 'CLOSED' } },
]

export const MODERATION_PLAYER_STATES: readonly {
  value: ModerationPlayerState
  label: MessageKey
  query: Pick<ModerationPlayersFilters, 'status'>
}[] = [
  { value: 'all', label: 'home.all', query: {} },
  { value: 'active', label: 'moderation.playersActive', query: { status: 'ACTIVE' } },
  { value: 'suspended', label: 'moderation.playersSuspended', query: { status: 'SUSPENDED' } },
]

export const MODERATION_PLAYER_REASONS: readonly PlayerReportReason[] = [
  'CHEATING',
  'HARASSMENT',
  'HATE_SPEECH',
  'INAPPROPRIATE_CONTENT',
  'SPAM',
  'OTHER',
]

/** Les tris, le premier par défaut. */
export const MODERATION_PLAYER_SORTS: readonly { value: ModerationPlayerSort; label: MessageKey }[] = [
  { value: 'RECENT', label: 'moderation.sortRecent' },
  { value: 'RECENT_REPORT', label: 'moderation.sortRecentReport' },
  { value: 'MOST_REPORTS', label: 'moderation.sortMostReports' },
]

export const moderationPlayerQuery = ({
  reports,
  reasons,
  state,
  premium,
  staff,
}: ModerationPlayerFilter): Pick<ModerationPlayersFilters, 'reports' | 'reasons' | 'status' | 'premium' | 'staff'> => ({
  ...MODERATION_PLAYER_REPORTS.find(({ value }) => value === reports)?.query,
  ...(reasons.length > 0 && { reasons: [...reasons] }),
  ...MODERATION_PLAYER_STATES.find(({ value }) => value === state)?.query,
  ...(premium && { premium }),
  ...(staff && { staff }),
})

/** Filtres actifs, pour le badge du bouton Filtres. */
export const moderationPlayerFilterCount = ({ reports, reasons, state, premium, staff }: ModerationPlayerFilter) =>
  Number(reports !== 'all') + reasons.length + Number(state !== 'all') + Number(premium) + Number(staff)

/** Ajoute le motif, ou le retire s'il y est déjà. */
export const togglePlayerReason = (reasons: readonly PlayerReportReason[], reason: PlayerReportReason) =>
  reasons.includes(reason) ? reasons.filter((item) => item !== reason) : [...reasons, reason]

/** « Triche ». */
export const playerReasonLabel = (reason: PlayerReportReason, t: Translator) => t(`report.player.${reason}`)

/** « Triche · 64 ». */
export const playerReasonCountLabel = ({ reason, count }: PlayerReasonCount, t: Translator, language: string) =>
  `${playerReasonLabel(reason, t)} · ${formatNumber(count, language)}`

/** Le pseudonyme, ou ce qui le remplace : un compte supprimé, ou qui n'a pas fini son inscription. */
export const staffPlayerName = (
  status: AdminUserRow['account']['status'],
  pseudonym: string | undefined,
  t: Translator,
) => pseudonym ?? t(status === 'DELETED' ? 'moderation.reporterDeleted' : 'moderation.noPseudonym')

/** « Suspendu · Staff · adresse » : le nombre de signalements à traiter est la pastille de la ligne. */
export const moderationPlayerSummary = ({ status, staff, email }: AdminUserRow['account'], t: Translator): string =>
  [status === 'SUSPENDED' && t('moderation.playerSuspended'), staff && t('moderation.staff'), email]
    .filter(Boolean)
    .join(' · ')

/** « 12 oct. 2026 ». */
export const staffDate = (value: string, language: string) =>
  formatDate(new Date(value), language, { day: 'numeric', month: 'short', year: 'numeric' })

/** « Jusqu'au 12 oct. 2027 », ou « Sans limite ». */
export const staffUntil = (value: string | null, t: Translator, language: string) =>
  value ? t('moderation.until', { date: staffDate(value, language) }) : t('moderation.noLimit')

/** Le motif d'une suspension, tel que le joueur suspendu le lit : « triche ». */
export const suspensionReason = ({ reason }: Pick<UserSuspension, 'reason'>, t: Translator) =>
  t(`onboarding.ended.reason.${reason}`)

/** « Aujourd'hui », « Hier », « 27 déc. », avec l'année si ce n'est plus la même. */
export function staffDay(value: string, t: Translator, language: string, now = new Date()) {
  const date = new Date(value)
  const midnight = (day: Date) => new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime()
  const days = Math.round((midnight(now) - midnight(date)) / 86_400_000)
  if (days <= 0) return t('topic.today')
  if (days === 1) return t('topic.yesterday')
  if (date.getFullYear() !== now.getFullYear()) return staffDate(value, language)
  return formatDate(date, language, { day: 'numeric', month: 'short' })
}

/** Ce que montre la carte d'un signalement (`ReportCard`) ; `pseudonym` : celui que porte le joueur aujourd'hui. */
export function playerReportCard(
  { report }: Pick<AdminUserReportItem, 'report'>,
  pseudonym: string | undefined,
  t: Translator,
  language: string,
  now = new Date(),
) {
  const { reasons, comment, context, snapshot, status, createdAt, resolutionNote } = report
  const renamed = snapshot !== '' && snapshot !== pseudonym
  return {
    reasons: reasons.map((reason) => playerReasonLabel(reason, t)),
    comment: comment ?? undefined,
    note:
      [renamed && t('moderation.formerName', { name: snapshot }), resolutionNote].filter(Boolean).join(' · ') ||
      undefined,
    outcome:
      status === 'OPEN'
        ? undefined
        : t(status === 'RESOLVED' ? 'moderation.playerResolved' : 'moderation.playerDismissed'),
    context: `${t(context === 'GAME' ? 'moderation.fromGame' : 'moderation.fromProfile')} · ${staffDay(createdAt, t, language, now)}`,
  }
}

const period = (from: string, to: string | null, t: Translator, language: string) =>
  to
    ? t('moderation.period', { from: staffDate(from, language), to: staffDate(to, language) })
    : t('moderation.since', { from: staffDate(from, language) })

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)
const uncapitalize = (value: string) => value.charAt(0).toLowerCase() + value.slice(1)

/** « Triche » : le même motif, dans la liste où le staff le choisit. */
export const suspensionReasonLabel = (reason: SuspensionReason, t: Translator) =>
  capitalize(suspensionReason({ reason }, t))

/** « La suspension en cours (jusqu'au 5 janv. 2027) prend fin… » */
export const reinstatementText = (
  { suspendedUntil }: Pick<UserSuspension, 'suspendedUntil'>,
  t: Translator,
  language: string,
) => t('moderation.reactivateText', { until: uncapitalize(staffUntil(suspendedUntil, t, language)) })

/** « Son droit (jusqu'au 5 janv. 2027) s'arrête aussitôt… » */
export const premiumRevocationText = (
  { premiumUntil }: Pick<UserPremium, 'premiumUntil'>,
  t: Translator,
  language: string,
) => t('moderation.revokePremiumText', { until: uncapitalize(staffUntil(premiumUntil, t, language)) })

/** Une suspension passée ou en cours : son motif, sa durée réelle et les notes internes. */
export const suspensionRow = (suspension: UserSuspension, t: Translator, language: string) => ({
  id: suspension.suspensionId,
  label: capitalize(suspensionReason(suspension, t)),
  sub: [
    period(suspension.suspendedAt, suspension.reinstatedAt ?? suspension.suspendedUntil, t, language),
    suspension.note,
    suspension.reinstatementNote,
  ]
    .filter(Boolean)
    .join(' · '),
})

const PREMIUM_SOURCE: Record<UserPremium['source'], MessageKey> = {
  MANUAL: 'moderation.premiumManual',
  APP_STORE: 'moderation.premiumAppStore',
  PLAY: 'moderation.premiumPlay',
  WEB: 'moderation.premiumWeb',
}

/** Un droit Premium passé ou en cours : d'où il vient, sa durée réelle et la note de son retrait. */
export const premiumRow = (premium: UserPremium, t: Translator, language: string) => ({
  id: premium.premiumId,
  label: t(PREMIUM_SOURCE[premium.source]),
  sub: [period(premium.grantedAt, premium.revokedAt ?? premium.premiumUntil, t, language), premium.revocationNote]
    .filter(Boolean)
    .join(' · '),
})
