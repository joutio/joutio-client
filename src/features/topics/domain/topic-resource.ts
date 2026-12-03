import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { TopicRefView } from '../types.js'

/** Le sujet tel que theme le sert (`topic`) : détails, statut, fermeture et équipe, versionné par sa séquence. */
export type TopicResponse = QueryPayload<'topic'>
/** Un événement du sujet (`type` : le nom de l'événement du domaine), poussé après la valeur. */
export type TopicEvent = QueryEventOf<'topic'>

/** La popularité d'un sujet (`topic-popularity`) : abonnés, parties, questions approuvées, fraîcheur. */
export type TopicPopularityResponse = QueryPayload<'topic-popularity'>
export type TopicPopularityEvent = QueryEventOf<'topic-popularity'>

/** Le suivi d'un sujet par un joueur (`topic-follow`, clé `joueur:sujet`) ; la ligne reste après « ne plus suivre ». */
export type TopicFollowResponse = QueryPayload<'topic-follow'>
export type TopicFollowEvent = QueryEventOf<'topic-follow'>

/**
 * Le sujet après `event` : la même application que `Topic.apply` côté serveur. La création n'arrive jamais après la
 * valeur (un sujet inconnu est relu) ; la suppression retire la ressource.
 */
export function onTopicEvent(topic: TopicResponse, event: TopicEvent): TopicResponse | null {
  switch (event.type) {
    case 'TopicCreatedEvent':
    case 'TopicUnpublishedAfterAccountDeletionEvent':
      return topic
    case 'TopicDeletedEvent':
      return null
    case 'TopicEditedEvent': {
      const { details, requestedBy, editedAt } = event.payload
      return {
        ...topic,
        names: details.names,
        descriptions: details.descriptions,
        category: details.category,
        imageUrl: details.imageUrl ?? null,
        bannerUrl: details.bannerUrl ?? null,
        pictogramUrl: details.pictogramUrl ?? null,
        titles: details.titles,
        official: details.official,
        updatedBy: requestedBy,
        updatedAt: editedAt,
      }
    }
    case 'TopicStatusChangedEvent': {
      const { status, closed, reason, requestedBy, changedAt } = event.payload
      return {
        ...topic,
        status,
        closed,
        closedReason: closed ? (reason ?? null) : null,
        updatedBy: requestedBy,
        updatedAt: changedAt,
      }
    }
    case 'TopicMemberSetEvent': {
      const { userId, role, requestedBy, occurredAt } = event.payload
      return { ...topic, members: { ...topic.members, [userId]: role }, updatedBy: requestedBy, updatedAt: occurredAt }
    }
    case 'TopicMemberRemovedEvent': {
      const { userId, requestedBy, occurredAt } = event.payload
      const members = { ...topic.members }
      delete members[userId]
      return { ...topic, members, updatedBy: requestedBy, updatedAt: occurredAt }
    }
  }
}

/** La popularité après `event` : chaque événement porte l'état entier. */
export const onTopicPopularityEvent = (
  popularity: TopicPopularityResponse,
  event: TopicPopularityEvent,
): TopicPopularityResponse => ({
  ...popularity,
  followers: event.payload.followers,
  games: event.payload.games,
  approvedQuestions: event.payload.approvedQuestions,
  freshAt: event.payload.freshAt ?? null,
})

/** Le suivi après `event`. */
export const onTopicFollowEvent = (follow: TopicFollowResponse, event: TopicFollowEvent): TopicFollowResponse =>
  event.type === 'TopicFollowedEvent'
    ? { ...follow, followed: true, changedAt: event.payload.followedAt }
    : { ...follow, followed: false, changedAt: event.payload.unfollowedAt }

/** Clé du suivi d'un sujet par un joueur (`topic-follow`). */
export const topicFollowKey = (userId: string, topicId: string) => `${userId}:${topicId}`

/** Le rôle du joueur dans l'équipe du sujet, `null` s'il n'en est pas. */
export const roleIn = (topic: TopicResponse, userId: string | undefined) =>
  (userId ? topic.members[userId] : undefined) ?? null

/** Référence d'un sujet pour une ligne (nom, univers, visuels) : vide tant que sa ressource n'est pas lue. */
export const topicRefOf = (topicId: string, topic: TopicResponse | null | undefined): TopicRefView => ({
  topicId,
  names: topic?.names ?? {},
  category: topic?.category ?? null,
  imageUrl: topic?.imageUrl ?? null,
  pictogramUrl: topic?.pictogramUrl ?? null,
  official: topic?.official ?? false,
})
