import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { TopicRefView } from '../types.js'

/** Le sujet tel que theme le sert (`topic`) : détails, statut, fermeture et équipe, versionné par sa séquence. */
export type TopicResponse = QueryPayload<'topic'>

/** La popularité d'un sujet (`topic-popularity`) : abonnés, parties, questions approuvées, fraîcheur. */
export type TopicPopularityResponse = QueryPayload<'topic-popularity'>

/** Le suivi d'un sujet par un joueur (`topic-follow`, clé `joueur:sujet`) ; la ligne reste après « ne plus suivre ». */
export type TopicFollowResponse = QueryPayload<'topic-follow'>

/** La progression d'un joueur dans un sujet (`topic-progress`, progression) : XP et duels joués. */
export type TopicProgressResponse = QueryPayload<'topic-progress'>

/** Clé du suivi d'un sujet par un joueur (`topic-follow`). */
export const topicFollowKey = (userId: string, topicId: string) => `${userId}:${topicId}`

/** Le rôle du joueur dans l'équipe du sujet, `null` s'il n'en est pas. */
export const roleIn = (topic: TopicResponse, userId: string | undefined) =>
  (userId ? topic.team[userId] : undefined) ?? null

/** Référence d'un sujet pour une ligne (nom, univers, visuels) : vide tant que sa ressource n'est pas lue. */
export const topicRefOf = (topicId: string, topic: TopicResponse | null | undefined): TopicRefView => ({
  topicId,
  names: topic?.names ?? {},
  category: topic?.category ?? null,
  imageUrl: topic?.imageUrl ?? null,
  pictogramUrl: topic?.pictogramUrl ?? null,
  titles: topic?.titles ?? null,
  official: topic?.official ?? false,
})
