import { readCatalog } from '../../../core/catalog/read-catalog.js'
import { nextPage } from '../../../core/query/pages.js'
import { infiniteQueryOptions, keepPreviousData, queryOptions, skipToken } from '@tanstack/react-query'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { MAX_PAGES } from '../../../core/query/pages.js'
import type { CatalogueFilters, RankingFilters, TopicScope } from '../types.js'
import {
  getCataloguePage,
  getFacets,
  getLeaderboardPage,
  getTopicLeaderboard,
  getTopicRank,
} from '../services/topics-query.service.js'
import { topicKeys } from './keys.js'

export const topicQueries = {
  /** Suivis en cours du joueur, lus à l'ouverture ; chacun est ensuite suivi par `topic-follow`. */
  followed: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: topicKeys.followed(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'followed-topics', {}, signal) : skipToken,
    }),
  /** Sujets dont le joueur est membre, lus à l'ouverture ; chacun est ensuite suivi par `topic`. */
  mine: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: topicKeys.mine(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'my-topics', {}, signal) : skipToken,
    }),
  rank: (http: HttpClient, topicId: string | undefined) =>
    queryOptions({
      queryKey: topicKeys.rank(topicId),
      ...READ_ON_OPEN,
      queryFn: topicId ? ({ signal }) => getTopicRank(http, topicId, signal) : skipToken,
    }),
  completion: (http: HttpClient, topicId: string | undefined) =>
    queryOptions({
      queryKey: topicKeys.completion(topicId),
      ...READ_ON_OPEN,
      queryFn: topicId ? ({ signal }) => readCatalog(http, 'topic-completion', { topicId }, signal) : skipToken,
    }),
  leaderboard: (http: HttpClient, topicId: string | undefined) =>
    queryOptions({
      queryKey: topicKeys.leaderboard(topicId),
      ...READ_ON_OPEN,
      queryFn: topicId ? ({ signal }) => getTopicLeaderboard(http, topicId, signal) : skipToken,
    }),
  /** Catalogue filtré : un changement de filtre garde les résultats précédents affichés. */
  catalogue: (http: HttpClient, filters: CatalogueFilters) =>
    infiniteQueryOptions({
      queryKey: topicKeys.list({ ...filters, categories: [...filters.categories] }),
      queryFn: ({ pageParam, signal }) => getCataloguePage(http, filters, pageParam, signal),
      initialPageParam: 0,
      getNextPageParam: (last) => (last.last ? undefined : last.page + 1),
      maxPages: MAX_PAGES,
      placeholderData: keepPreviousData,
    }),
  facets: (http: HttpClient, query: string, scope: TopicScope) =>
    queryOptions({
      queryKey: topicKeys.facets(query, scope),
      queryFn: ({ signal }) => getFacets(http, query, scope, signal),
    }),
  board: (http: HttpClient, topicId: string | undefined, filters: RankingFilters) =>
    infiniteQueryOptions({
      queryKey: topicKeys.board(topicId, filters),
      ...READ_ON_OPEN,
      queryFn: topicId
        ? ({ pageParam, signal }) => getLeaderboardPage(http, topicId, filters, pageParam, signal)
        : skipToken,
      initialPageParam: 0,
      getNextPageParam: (last) => nextPage(last.page),
      maxPages: MAX_PAGES,
      placeholderData: keepPreviousData,
    }),
}
