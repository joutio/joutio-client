import { catalogCommand, catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Le sujet (`topic`, theme) : détails, statut, fermeture ; valeur entière poussée à chaque changement. */
export const topicQuery = catalogResource('topic')

/** Les compteurs d'un sujet (`topic-stats`) : abonnés, questions jouables, parties. */
export const topicStatsQuery = catalogResource('topic-stats')

/** La progression d'un joueur dans un sujet (`topic-progress`, profile), clé `joueur:sujet` : XP et parties. */
export const topicProgressQuery = catalogResource('topic-progress')

export const topicProgressKey = (userId: string, topicId: string) => `${userId}:${topicId}`

/** Les sujets suivis du joueur (`followed-topics`, social) : ids, les plus récents d'abord. */
export type FollowedTopicsResponse = QueryPayload<'followed-topics'>

/** Un sujet entre dans les suivis ou en sort. */
export const onFollowedTopicsEvent = (
  followed: FollowedTopicsResponse,
  event: QueryEventOf<'followed-topics'>,
): FollowedTopicsResponse =>
  event.type === 'Added'
    ? followed.topicIds.includes(event.payload.topicId)
      ? followed
      : { ...followed, topicIds: [event.payload.topicId, ...followed.topicIds] }
    : { ...followed, topicIds: followed.topicIds.filter((id) => id !== event.payload.topicId) }

export const followedTopicsQuery = catalogQuery('followed-topics', onFollowedTopicsEvent)

export const followTopicCommand = catalogCommand('follow-topic')
export const unfollowTopicCommand = catalogCommand('unfollow-topic')
