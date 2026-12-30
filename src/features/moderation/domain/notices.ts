import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import { NOTICE_DECISIONS, type NoticeDecision } from '../schema.js'
import type { ModerationQueueSort } from '../screens.js'
import type { ContentNoticeItem, ContentNoticeScreen } from '../types.js'
import { staffDay } from './players.js'

/** Les tris d'une file de signalements, contenus ou bugs, le premier par défaut. */
export const MODERATION_QUEUE_SORTS: readonly { value: ModerationQueueSort; label: MessageKey }[] = [
  { value: 'RECENT', label: 'social.sortRecent' },
  { value: 'OLDEST', label: 'social.sortOldest' },
]

/** « Droit d'auteur » : ce qui est reproché, en titre. */
export const noticeCategoryLabel = (category: ContentNoticeItem['category'], t: Translator) =>
  t(`moderation.notice.${category}`)

/** « Image retirée ». */
export function noticeDecisionLabel(decision: NoticeDecision, t: Translator) {
  const { label } = NOTICE_DECISIONS.find(({ value }) => value === decision) ?? NOTICE_DECISIONS[0]
  return t(label)
}

/** Une adresse se lit sans son protocole. */
export const noticeAddress = (contentUrl: string) => contentUrl.replace(/^https?:\/\//i, '')

/** L'adresse à ouvrir. Le notifiant l'écrit librement : seul un lien `http(s)` s'ouvre, jamais une phrase ni un autre protocole. */
export const noticeLink = (contentUrl: string) => (/^https?:\/\/\S+$/i.test(contentUrl) ? contentUrl : undefined)

/**
 * « Harry Potter · Image retirée · Hier » : le sujet visé ou le domaine, la décision prise, puis sa date ou celle de réception.
 * Dans un sujet (`inTopic`), le notifiant remplace le sujet, le même à chaque ligne.
 */
export function noticeSummary(
  { topic, contentUrl, notifierName, decision, decidedAt, receivedAt }: ContentNoticeItem,
  { inTopic = false }: { inTopic?: boolean },
  t: Translator,
  language: string,
  now = new Date(),
) {
  const target = topic?.name ?? noticeAddress(contentUrl).split('/')[0]
  return [
    inTopic ? notifierName : target,
    decision && noticeDecisionLabel(decision, t),
    staffDay(decidedAt ?? receivedAt, t, language, now),
  ]
    .filter(Boolean)
    .join(' · ')
}

/** « Reçu · Hier ». */
export const noticeReceived = (
  { receivedAt }: Pick<ContentNoticeScreen, 'receivedAt'>,
  t: Translator,
  language: string,
  now = new Date(),
) => t('moderation.noticeReceived', { date: staffDay(receivedAt, t, language, now) })

/** « Titulaire des droits ». */
export const notifierQualityLabel = (quality: ContentNoticeScreen['notifierQuality'], t: Translator) =>
  t(`moderation.notifier.${quality}`)
