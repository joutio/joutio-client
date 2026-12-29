import { z } from 'zod'
import type { Schema } from '../../core/api/types.js'
import type { MessageKey } from '../../core/i18n/translate.js'

export type SuspensionReason = Schema<'SuspendUserRequest'>['reason']
export type NoticeDecision = Schema<'DecideContentNoticeRequest'>['decision']
export type ReportOutcome = Schema<'CloseOpenUserReportsRequest'>['outcome']

export const MAX_STAFF_NOTE = 500
export const MAX_NOTICE_REASON = 1000

/** Les motifs d'une suspension, dans l'ordre du serveur. */
export const SUSPENSION_REASONS = [
  'HARASSMENT',
  'HATE_SPEECH',
  'THREATS',
  'IMPERSONATION',
  'PRIVACY_VIOLATION',
  'INAPPROPRIATE_CONTENT',
  'SPAM',
  'COPYRIGHT',
  'CHEATING',
  'EXPLOIT_ABUSE',
  'MULTIPLE_ACCOUNTS',
  'TERMS_VIOLATION',
  'MINOR_SAFETY',
  'FRAUD',
  'OTHER',
] as const satisfies readonly SuspensionReason[]

/** Les durées proposées ; `hours` absent : définitive. */
export const SUSPENSION_DURATIONS = [
  { value: 'HOUR', hours: 1, label: 'moderation.durationHour' },
  { value: 'DAY', hours: 24, label: 'moderation.durationDay' },
  { value: 'DAYS_3', hours: 72, label: 'moderation.durationDays3' },
  { value: 'WEEK', hours: 168, label: 'moderation.durationWeek' },
  { value: 'DAYS_30', hours: 720, label: 'moderation.durationDays30' },
  { value: 'FOREVER', hours: null, label: 'moderation.durationForever' },
] as const satisfies readonly { value: string; hours: number | null; label: MessageKey }[]

/** Les durées d'un droit Premium donné par le staff ; `days` absent : sans limite. */
export const PREMIUM_DURATIONS = [
  { value: 'DAY', days: 1, label: 'moderation.durationDay' },
  { value: 'WEEK', days: 7, label: 'moderation.durationWeek' },
  { value: 'DAYS_30', days: 30, label: 'moderation.durationDays30' },
  { value: 'DAYS_90', days: 90, label: 'moderation.durationDays90' },
  { value: 'YEAR', days: 365, label: 'moderation.durationYear' },
  { value: 'FOREVER', days: null, label: 'moderation.noLimit' },
] as const satisfies readonly { value: string; days: number | null; label: MessageKey }[]

export type PremiumDuration = (typeof PREMIUM_DURATIONS)[number]['value']

export type SuspensionDuration = (typeof SUSPENSION_DURATIONS)[number]['value']

/** Les issues d'un signalement clos, et ce que chacune veut dire. */
export const REPORT_OUTCOMES = [
  { value: 'RESOLVED', label: 'moderation.playerResolved', hint: 'moderation.playerResolvedHint' },
  { value: 'DISMISSED', label: 'moderation.playerDismissed', hint: 'moderation.playerDismissedHint' },
] as const satisfies readonly { value: ReportOutcome; label: MessageKey; hint: MessageKey }[]

/** Les suites d'un contenu notifié, et ce que chacune constate. */
export const NOTICE_DECISIONS = [
  { value: 'IMAGE_REMOVED', label: 'moderation.imageRemoved', hint: 'moderation.imageRemovedHint' },
  { value: 'QUESTION_REMOVED', label: 'moderation.questionRemoved', hint: 'moderation.questionRemovedHint' },
  { value: 'TOPIC_CLOSED', label: 'moderation.topicClosed', hint: 'moderation.topicClosedHint' },
  { value: 'REJECTED', label: 'moderation.noticeRejected', hint: 'moderation.noticeRejectedHint' },
] as const satisfies readonly { value: NoticeDecision; label: MessageKey; hint: MessageKey }[]

/** Note interne, facultative. */
const note = z
  .string()
  .trim()
  .max(MAX_STAFF_NOTE, { error: 'form.tooLong' satisfies MessageKey })

const choice = <T extends string>(values: readonly [T, ...T[]]) =>
  z.enum(values, { error: 'form.reasonRequired' satisfies MessageKey })

/** Suspendre un joueur : motif et durée obligatoires. `closeReports` clôt aussi ses signalements ouverts. */
export const suspendPlayerSchema = z.object({
  reason: choice(SUSPENSION_REASONS),
  duration: choice(['HOUR', 'DAY', 'DAYS_3', 'WEEK', 'DAYS_30', 'FOREVER'] satisfies [
    SuspensionDuration,
    ...SuspensionDuration[],
  ]),
  note,
  closeReports: z.boolean(),
})

export const reinstatePlayerSchema = z.object({ note })

/** Clore un ou tous les signalements d'un joueur : une même décision, obligatoire. */
export const closePlayerReportsSchema = z.object({ outcome: choice(['RESOLVED', 'DISMISSED']), note })

/** Donner Premium : une durée, obligatoire. */
export const grantPremiumSchema = z.object({
  duration: choice(['DAY', 'WEEK', 'DAYS_30', 'DAYS_90', 'YEAR', 'FOREVER'] satisfies [
    PremiumDuration,
    ...PremiumDuration[],
  ]),
})

export const revokePremiumSchema = z.object({ note })

/** Décider d'un contenu notifié : la suite donnée et son motif, tous deux obligatoires. */
export const decideContentNoticeSchema = z.object({
  decision: choice(['IMAGE_REMOVED', 'QUESTION_REMOVED', 'TOPIC_CLOSED', 'REJECTED'] satisfies [
    NoticeDecision,
    ...NoticeDecision[],
  ]),
  reason: z
    .string()
    .trim()
    .min(1, { error: 'form.reasonRequired' satisfies MessageKey })
    .max(MAX_NOTICE_REASON, { error: 'form.tooLong' satisfies MessageKey }),
})

export type DecideContentNoticeInput = z.input<typeof decideContentNoticeSchema>
export type DecideContentNoticeValues = z.output<typeof decideContentNoticeSchema>
export type SuspendPlayerInput = z.input<typeof suspendPlayerSchema>
export type SuspendPlayerValues = z.output<typeof suspendPlayerSchema>
export type ClosePlayerReportsInput = z.input<typeof closePlayerReportsSchema>
export type ClosePlayerReportsValues = z.output<typeof closePlayerReportsSchema>
export type GrantPremiumInput = z.input<typeof grantPremiumSchema>
export type GrantPremiumValues = z.output<typeof grantPremiumSchema>
