import { useQueryClient, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { topicFollowKey, type TopicFollowResponse } from '../domain/topic-resource.js'
import { followTopicCommand, topicFollowQuery, topicPopularityQuery, unfollowTopicCommand } from '../query/catalog.js'

/** Le suivi du sujet par le joueur, d'après la ressource `topic-follow` en cache ; `undefined` s'il n'est pas lu. */
const followNow = (client: QueryClient, userId: string, topicId: string) => {
  const entry = client.getQueryData<QueryEntry<TopicFollowResponse>>(
    queryEntryKey(topicFollowQuery.name, topicFollowKey(userId, topicId)),
  )
  return entry ? (selectQueryPayload(entry)?.followed ?? false) : undefined
}

/**
 * Le suivi bascule et le compteur d'abonnés bouge d'autant ; l'événement du serveur, qui porte l'état entier, les
 * remplace. Un sujet jamais suivi n'a pas de ressource `topic-follow` à changer : son premier suivi se voit à
 * l'arrivée de l'événement. Les listes (suivis, catalogue filtré) sont relues par `topic-follow` (`invalidates`).
 */
const flipFollow = (client: QueryClient, userId: string, topicId: string, follow: boolean) =>
  followNow(client, userId, topicId) === follow
    ? []
    : [
        optimistic(topicFollowQuery, topicFollowKey(userId, topicId), (current) => ({ ...current, followed: follow })),
        optimistic(topicPopularityQuery, topicId, (popularity) => ({
          ...popularity,
          followers: Math.max(0, popularity.followers + (follow ? 1 : -1)),
        })),
      ]

/** Suivre un sujet (`{ topicId }`) : suivi et compteur d'abonnés changent tout de suite. */
export function useFollowTopic(userId: string) {
  const client = useQueryClient()
  return useJoutioCommand(followTopicCommand, {
    optimistic: ({ topicId }) => flipFollow(client, userId, topicId, true),
  })
}

/** Ne plus suivre un sujet (`{ topicId }`). */
export function useUnfollowTopic(userId: string) {
  const client = useQueryClient()
  return useJoutioCommand(unfollowTopicCommand, {
    optimistic: ({ topicId }) => flipFollow(client, userId, topicId, false),
  })
}
