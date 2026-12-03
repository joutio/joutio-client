import { catalogCommand, catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import { onTopicEvent, onTopicFollowEvent, onTopicPopularityEvent } from '../domain/topic-resource.js'

/** Le sujet (`topic`, theme) : détails, statut, fermeture et équipe, tenus par ses événements. */
export const topicQuery = catalogQuery('topic', onTopicEvent)

/** La popularité d'un sujet (`topic-popularity`) : abonnés, parties, questions approuvées. */
export const topicPopularityQuery = catalogQuery('topic-popularity', onTopicPopularityEvent)

/** Le suivi d'un sujet par un joueur (`topic-follow`), clé `joueur:sujet` (`topicFollowKey`). */
export const topicFollowQuery = catalogQuery('topic-follow', onTopicFollowEvent)

/** La progression d'un joueur dans un sujet (`topic-progress`, progression), clé `joueur:sujet` : XP et parties. */
export const topicProgressQuery = catalogResource('topic-progress')

export const topicProgressKey = (userId: string, topicId: string) => `${userId}:${topicId}`

export const followTopicCommand = catalogCommand('follow-topic')
export const unfollowTopicCommand = catalogCommand('unfollow-topic')
