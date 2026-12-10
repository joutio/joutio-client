import { readCatalog } from '../../../core/catalog/read-catalog.js'
import { infiniteQueryOptions, queryOptions, skipToken } from '@tanstack/react-query'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { keepPreviousWhen, pageQuery } from '../../../core/query/pages.js'
import type { HistoryFilters } from '../types.js'
import { getHistoryPage } from '../services/profile-query.service.js'
import { profileKeys } from './keys.js'

/** Lectures d'un joueur, relues à chaque ouverture (une partie ou un déblocage les change) ; `userId` absent : aucune requête. */
export const profileQueries = {
  activity: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: profileKeys.activity(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'player-activity', { userId }, signal) : skipToken,
    }),
  badges: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: profileKeys.badges(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'player-badges', { userId }, signal) : skipToken,
    }),
  topics: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: profileKeys.topics(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'played-topics', { userId }, signal) : skipToken,
    }),
  titles: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: profileKeys.titles(userId),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'player-titles', { userId }, signal) : skipToken,
    }),
  headToHead: (http: HttpClient, userId: string | undefined, against: string) =>
    queryOptions({
      queryKey: profileKeys.headToHead(userId, against),
      ...READ_ON_OPEN,
      queryFn: userId ? ({ signal }) => readCatalog(http, 'head-to-head', { userId, against }, signal) : skipToken,
    }),
  /** Historique filtré et paginé ; un changement de filtre garde la liste du même joueur affichée. */
  history: (http: HttpClient, userId: string | undefined, filters: HistoryFilters) =>
    infiniteQueryOptions({
      queryKey: profileKeys.history(userId, filters),
      ...READ_ON_OPEN,
      ...pageQuery(userId ? (page, signal) => getHistoryPage(http, userId, filters, page, signal) : undefined),
      placeholderData: keepPreviousWhen((key: readonly unknown[]) => userId !== undefined && key[1] === userId),
    }),
}
