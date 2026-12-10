import type { TopicPopularityResponse, TopicResponse } from './topic-resource.js'
import type { TopicCardResponse, TopicCardView } from '../types.js'

/** La carte relayée par le BFF (pages du catalogue), avant le suivi du lecteur ; `overlayCard` la complète. */
export const cardViewOf = (card: TopicCardResponse): TopicCardView => ({
  topicId: card.topicId,
  names: card.names,
  description: card.descriptions.fr ?? null,
  descriptions: card.descriptions,
  category: card.category,
  imageUrl: card.imageUrl,
  bannerUrl: card.bannerUrl,
  pictogramUrl: card.pictogramUrl,
  followersCount: card.followers,
  questionsCount: card.approvedQuestions,
  followed: false,
  status: card.status,
  official: card.official,
  titles: card.titles,
})

/** La carte d'un sujet composée de ses ressources `topic` et `topic-popularity`, et des suivis du lecteur. */
export const cardOf = (
  topic: TopicResponse,
  popularity: TopicPopularityResponse | null | undefined,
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
  followersCount: popularity?.followers ?? 0,
  questionsCount: popularity?.approvedQuestions ?? 0,
  followed: followed?.has(topic.topicId) ?? false,
  status: topic.status,
  official: topic.official,
  titles: topic.titles,
})

/**
 * Une carte telle qu'affichée : son suivi par le lecteur (ressources `topic-follow`), son contenu tenu par la
 * ressource `topic` et ses compteurs par `topic-popularity` quand elles sont lues (un renommage se voit partout).
 */
export function overlayCard(
  card: TopicCardView,
  followed: ReadonlySet<string> | undefined,
  topic: TopicResponse | null | undefined,
  popularity?: TopicPopularityResponse | null,
): TopicCardView {
  const live = topic ? cardOf(topic, popularity, followed) : card
  return {
    ...card,
    ...live,
    followersCount: popularity ? popularity.followers : card.followersCount,
    questionsCount: popularity ? popularity.approvedQuestions : card.questionsCount,
    followed: followed ? followed.has(card.topicId) : card.followed,
  }
}
