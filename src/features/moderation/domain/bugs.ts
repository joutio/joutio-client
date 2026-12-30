import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { BugReportItem, BugReportScreen } from '../types.js'
import { staffDay } from './players.js'

/** « App Android » : d'où vient le bug. */
export const bugPlatformLabel = (platform: BugReportItem['platform'], t: Translator) => t(`moderation.bug.${platform}`)

/** « App Android 0.42.0 · Hier » : d'où il vient, puis sa date de clôture ou celle de réception. */
export const bugSummary = (
  { platform, appVersion, closedAt, receivedAt }: BugReportItem,
  t: Translator,
  language: string,
  now = new Date(),
) =>
  `${[bugPlatformLabel(platform, t), appVersion].filter(Boolean).join(' ')} · ${staffDay(closedAt ?? receivedAt, t, language, now)}`

/** « Reçu · Hier », puis « Traité · Aujourd'hui ». */
export const bugState = (
  { closedAt, receivedAt }: Pick<BugReportScreen, 'closedAt' | 'receivedAt'>,
  t: Translator,
  language: string,
  now = new Date(),
) =>
  t(closedAt ? 'moderation.bugClosedOn' : 'moderation.noticeReceived', {
    date: staffDay(closedAt ?? receivedAt, t, language, now),
  })

/** Ce que l'app a joint d'elle-même, sans ce qu'elle ne savait pas. */
export const bugContext = ({
  appVersion,
  clientVersion,
  serverVersion,
  device,
}: BugReportScreen): { label: MessageKey; value: string }[] =>
  [
    { label: 'help.appVersion' as const, value: appVersion },
    { label: 'help.clientVersion' as const, value: clientVersion },
    { label: 'help.serverVersion' as const, value: serverVersion },
    { label: 'moderation.bugDevice' as const, value: device },
  ].filter((line): line is { label: typeof line.label; value: string } => Boolean(line.value))
