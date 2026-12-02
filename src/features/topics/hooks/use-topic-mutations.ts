import { useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { topicKeys } from '../query/keys.js'
import {
  followedTopicsQuery,
  followTopicCommand,
  topicStatsQuery,
  unfollowTopicCommand,
  type FollowedTopicsResponse,
} from '../query/catalog.js'
import type { TopicPage } from '../types.js'

/** Le joueur suit déjà le sujet, d'après la ressource `followed-topics` en cache. */
const followsNow = (client: QueryClient, userId: string, topicId: string) => {
  const entry = client.getQueryData<QueryEntry<FollowedTopicsResponse>>(queryEntryKey(followedTopicsQuery.name, userId))
  return entry ? (selectQueryPayload(entry)?.topicIds.includes(topicId) ?? false) : undefined
}

/** Le sujet entre dans mes suivis (ou en sort) et son compteur d'abonnés bouge d'autant, le temps de la commande. */
const flipFollow = (client: QueryClient, userId: string, topicId: string, follow: boolean) =>
  followsNow(client, userId, topicId) === follow
    ? []
    : [
        optimistic(followedTopicsQuery, userId, (followed) => ({
          ...followed,
          topicIds: follow
            ? [topicId, ...followed.topicIds.filter((id) => id !== topicId)]
            : followed.topicIds.filter((id) => id !== topicId),
        })),
        optimistic(topicStatsQuery, topicId, (stats) => ({
          ...stats,
          followers: Math.max(0, stats.followers + (follow ? 1 : -1)),
        })),
      ]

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
  return useJoutioCommand(followTopicCommand, {
    optimistic: ({ topicId }) => flipFollow(client, userId, topicId, true),
    accepted: ({ topicId }) => leaveFilteredLists(client, topicId, true),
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
