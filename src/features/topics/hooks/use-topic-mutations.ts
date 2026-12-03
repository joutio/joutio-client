import { useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { topicFollowKey, type TopicFollowResponse } from '../domain/topic-resource.js'
import { topicKeys } from '../query/keys.js'
import { followTopicCommand, topicFollowQuery, topicPopularityQuery, unfollowTopicCommand } from '../query/catalog.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { TopicPage } from '../types.js'

/** Le suivi du sujet par le joueur, d'après la ressource `topic-follow` en cache ; `undefined` s'il n'est pas lu. */
const followNow = (client: QueryClient, userId: string, topicId: string) => {
  const entry = client.getQueryData<QueryEntry<TopicFollowResponse>>(
    queryEntryKey(topicFollowQuery.name, topicFollowKey(userId, topicId)),
  )
  return entry ? (selectQueryPayload(entry)?.followed ?? false) : undefined
}

/**
 * Le suivi bascule et le compteur d'abonnés bouge d'autant, le temps de la commande. Un sujet jamais suivi n'a pas de
 * ressource `topic-follow` à corriger : son premier suivi se voit à l'arrivée de l'événement.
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

/** Un sujet suivi entre en tête des suivis lus à l'ouverture (`/api/topics/followed`), à la version acceptée. */
function enterFollowedList(client: QueryClient, userId: string, topicId: string, version: number | null, at: string) {
  const followId = topicFollowKey(userId, topicId)
  client.setQueryData(topicKeys.followed(userId), (list) =>
    list && !list.some((follow) => follow.followId === followId)
      ? [{ followId, topicId, userId, followed: true, changedAt: at, version: version ?? 0 }, ...list]
      : list,
  )
}

/** Le sujet quitte les listes affichées dont il ne respecte plus les filtres (« Suivis », « Masquer les suivis »). */
function leaveFilteredLists(client: QueryClient, topicId: string, follow: boolean) {
  client.getQueriesData<InfiniteData<TopicPage, number>>({ queryKey: topicKeys.lists() }).forEach(([key, data]) => {
    const filters = topicKeys.listFilters(key)
    if (!data || !(follow ? filters.hideFollowed : filters.followed)) return
    client.setQueryData(key, {
      ...data,
      pages: data.pages.map((page) => ({ ...page, topics: page.topics.filter((topic) => topic.topicId !== topicId) })),
    })
  })
}

/**
 * Suivre un sujet (`{ topicId }`) : suivis et compteur d'abonnés changent tout de suite ; une fois la commande acceptée,
 * la carte quitte les listes affichées filtrées sur « Masquer les suivis ».
 */
export function useFollowTopic(userId: string) {
  const client = useQueryClient()
  const { clock } = useJoutio()
  return useJoutioCommand(followTopicCommand, {
    optimistic: ({ topicId }) => flipFollow(client, userId, topicId, true),
    accepted: ({ topicId }, result) => {
      leaveFilteredLists(client, topicId, true)
      enterFollowedList(client, userId, topicId, result.version, new Date(clock()).toISOString())
    },
  })
}

/** Ne plus suivre un sujet (`{ topicId }`) : la carte quitte les listes affichées filtrées sur « Suivis ». */
export function useUnfollowTopic(userId: string) {
  const client = useQueryClient()
  return useJoutioCommand(unfollowTopicCommand, {
    optimistic: ({ topicId }) => flipFollow(client, userId, topicId, false),
    accepted: ({ topicId }) => leaveFilteredLists(client, topicId, false),
  })
}
