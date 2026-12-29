import { z } from 'zod'
import type { Schema } from '../../core/api/types.js'
import type { MessageKey } from '../../core/i18n/translate.js'

export type SuspensionReason = Schema<'SuspendUserRequest'>['reason']
export type ReportOutcome = Schema<'CloseOpenUserReportsRequest'>['outcome']

export const MAX_STAFF_NOTE = 500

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

export type SuspensionDuration = (typeof SUSPENSION_DURATIONS)[number]['value']

/** Les issues d'un signalement clos, et ce que chacune veut dire. */
export const REPORT_OUTCOMES = [
  { value: 'RESOLVED', label: 'moderation.playerResolved', hint: 'moderation.playerResolvedHint' },
  { value: 'DISMISSED', label: 'moderation.playerDismissed', hint: 'moderation.playerDismissedHint' },
] as const satisfies readonly { value: ReportOutcome; label: MessageKey; hint: MessageKey }[]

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

export type SuspendPlayerInput = z.input<typeof suspendPlayerSchema>
export type SuspendPlayerValues = z.output<typeof suspendPlayerSchema>
export type ClosePlayerReportsInput = z.input<typeof closePlayerReportsSchema>
export type ClosePlayerReportsValues = z.output<typeof closePlayerReportsSchema>
