import type { TopicResponse, TopicStatsResponse } from './topic-resource.js'
import type { TopicCardResponse, TopicCardView } from '../types.js'

/** La carte relayée par le BFF (pages du catalogue), avant le suivi du lecteur ; `overlayCard` la complète. */
export const cardViewOf = (card: TopicCardResponse): TopicCardView => ({
  topicId: card.topicId,
  names: card.names,
  description: card.description,
  descriptions: card.descriptions,
  category: card.category,
  imageUrl: card.imageUrl,
  bannerUrl: card.bannerUrl,
  pictogramUrl: card.pictogramUrl,
  followersCount: card.followersCount,
  questionsCount: card.questionsCount,
  followed: false,
  status: card.status,
  official: card.official,
  titles: card.titles,
})

/** La carte d'un sujet composée de ses ressources `topic` et `topic-stats`, et du suivi du lecteur. */
export const cardOf = (
  topic: TopicResponse,
  stats: TopicStatsResponse | null | undefined,
  followed: ReadonlySet<string> | undefined,
): TopicCardView => ({
  topicId: topic.topicId,
  names: topic.names,
  description: topic.descriptions.fr ?? null,
  descriptions: topic.descriptions,
  category: topic.category,
  imageUrl: topic.imageUrl,
  bannerUrl: topic.bannerUrl,
  pictogramUrl: topic.pictogramUrl,
  followersCount: stats?.followers ?? 0,
  questionsCount: stats?.questions ?? 0,
  followed: followed?.has(topic.topicId) ?? false,
  status: topic.status,
  official: topic.official,
  titles: topic.titles,
})

/**
 * Une carte telle qu'affichée : son suivi par le lecteur (ressource `followed-topics`), son contenu tenu par la
 * ressource `topic` et ses compteurs par `topic-stats` quand elles sont lues (un renommage se voit partout).
 */
export function overlayCard(
  card: TopicCardView,
  followed: ReadonlySet<string> | undefined,
  topic: TopicResponse | null | undefined,
  stats?: TopicStatsResponse | null,
): TopicCardView {
  const live = topic ? cardOf(topic, stats, followed) : card
  return {
    ...card,
    ...live,
    followersCount: stats ? stats.followers : card.followersCount,
    questionsCount: stats ? stats.questions : card.questionsCount,
    followed: followed ? followed.has(card.topicId) : card.followed,
  }
}
