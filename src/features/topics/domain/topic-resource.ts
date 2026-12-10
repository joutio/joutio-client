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
      return topic
    case 'TopicDeletedEvent':
      return null
    case 'TopicNameUpdatedEvent': {
      const { language, name, updatedBy, updatedAt } = event.payload
      return { ...topic, names: { ...topic.names, [language]: name }, updatedBy, updatedAt }
    }
    case 'TopicDescriptionUpdatedEvent': {
      const { language, description, updatedBy, updatedAt } = event.payload
      const descriptions = { ...topic.descriptions }
      if (description === null) {
        delete descriptions[language]
      } else {
        descriptions[language] = description
      }
      return { ...topic, descriptions, updatedBy, updatedAt }
    }
    case 'TopicCategoryUpdatedEvent': {
      const { category, updatedBy, updatedAt } = event.payload
      return { ...topic, category, updatedBy, updatedAt }
    }
    case 'TopicImageUpdatedEvent': {
      const { imageUrl, updatedBy, updatedAt } = event.payload
      return { ...topic, imageUrl, updatedBy, updatedAt }
    }
    case 'TopicBannerUpdatedEvent': {
      const { bannerUrl, updatedBy, updatedAt } = event.payload
      return { ...topic, bannerUrl, updatedBy, updatedAt }
    }
    case 'TopicPictogramUpdatedEvent': {
      const { pictogramUrl, updatedBy, updatedAt } = event.payload
      return { ...topic, pictogramUrl, updatedBy, updatedAt }
    }
    case 'TopicTitlesUpdatedEvent': {
      const { language, titles, updatedBy, updatedAt } = event.payload
      return { ...topic, titles: { ...topic.titles, [language]: titles }, updatedBy, updatedAt }
    }
    case 'TopicOfficialUpdatedEvent': {
      const { official, updatedBy, updatedAt } = event.payload
      return { ...topic, official, updatedBy, updatedAt }
    }
    case 'TopicPublishedEvent': {
      const { publishedBy, publishedAt } = event.payload
      return { ...topic, status: 'PUBLISHED', updatedBy: publishedBy, updatedAt: publishedAt }
    }
    case 'TopicUnpublishedEvent': {
      const { unpublishedBy, unpublishedAt } = event.payload
      return { ...topic, status: 'DRAFT', updatedBy: unpublishedBy, updatedAt: unpublishedAt }
    }
    case 'TopicClosedEvent': {
      const { reason, closedBy, closedAt } = event.payload
      return { ...topic, status: 'DRAFT', closed: true, closedReason: reason, updatedBy: closedBy, updatedAt: closedAt }
    }
    case 'TopicReopenedEvent': {
      const { reopenedBy, reopenedAt } = event.payload
      return { ...topic, closed: false, closedReason: null, updatedBy: reopenedBy, updatedAt: reopenedAt }
    }
    case 'TopicMemberAddedEvent': {
      const { memberId, role, addedBy, addedAt } = event.payload
      return { ...topic, team: { ...topic.team, [memberId]: role }, updatedBy: addedBy, updatedAt: addedAt }
    }
    case 'TopicMemberRoleUpdatedEvent': {
      const { memberId, role, updatedBy, updatedAt } = event.payload
      return { ...topic, team: { ...topic.team, [memberId]: role }, updatedBy, updatedAt }
    }
    case 'TopicMemberRemovedEvent': {
      const { memberId, removedBy, removedAt } = event.payload
      const team = { ...topic.team }
      delete team[memberId]
      return { ...topic, team, updatedBy: removedBy, updatedAt: removedAt }
    }
  }
}

/** La progression d'un joueur dans un sujet (`topic-progress`, progression) : XP et duels joués. */
export type TopicProgressResponse = QueryPayload<'topic-progress'>
export type TopicProgressEvent = QueryEventOf<'topic-progress'>

/** La progression après `event` : la même application que `TopicProgress.apply` côté serveur. */
export function onTopicProgressEvent(
  progress: TopicProgressResponse,
  event: TopicProgressEvent,
): TopicProgressResponse {
  switch (event.type) {
    case 'TopicXpAwardedEvent':
      return { ...progress, xp: progress.xp + event.payload.xp, games: progress.games + 1 }
    case 'MasteryTierReachedEvent':
      return progress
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
  (userId ? topic.team[userId] : undefined) ?? null

/** Référence d'un sujet pour une ligne (nom, univers, visuels) : vide tant que sa ressource n'est pas lue. */
export const topicRefOf = (topicId: string, topic: TopicResponse | null | undefined): TopicRefView => ({
  topicId,
  names: topic?.names ?? {},
  category: topic?.category ?? null,
  imageUrl: topic?.imageUrl ?? null,
  pictogramUrl: topic?.pictogramUrl ?? null,
  official: topic?.official ?? false,
})
