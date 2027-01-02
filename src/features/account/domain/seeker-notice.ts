import type { Translator } from '../../../core/i18n/translate.js'
import type { NotificationItem } from '../types.js'

/**
 * Ce que dit l'unique notification des joueurs qui cherchent, le dernier arrivé en tête : mêmes textes que sur le téléphone
 * (`SeekerNotice` du serveur).
 */
export function seekerNotice(
  { seekers, actor, topic }: Pick<NotificationItem, 'seekers' | 'actor' | 'topic'>,
  t: Translator,
): { title: string; body: string } {
  const topicOf = (played: NotificationItem['topic']) => played?.name ?? t('ds.randomTopic')
  const [latest, second, ...others] = seekers
  const name = (latest?.player ?? actor)?.pseudonym ?? t('notifications.somePlayer')
  const body = topicOf(latest ? latest.topic : topic)
  if (!second) return { title: t('notifications.seekingOne', { name }), body }
  if (others.length === 0)
    return {
      title: t('notifications.seekingTwo', { name, second: second.player.pseudonym }),
      body: `${body} · ${topicOf(second.topic)}`,
    }
  return { title: t('notifications.seekingMany', { name, count: others.length + 1 }), body }
}
