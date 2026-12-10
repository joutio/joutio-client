import {
  skipToken,
  type GetNextPageParamFunction,
  type QueryFunction,
  type QueryKey,
  type SkipToken,
} from '@tanstack/react-query'
import type { AbortSignalLike } from '../http.js'
import type { SearchResponse } from '../types/common.js'

/** Page suivante d'une recherche (`last`, `pageNumber`), `undefined` après la dernière. */
export const nextPage = <TPage extends Pick<SearchResponse<unknown>, 'last' | 'pageNumber'>>(
  last: TPage,
): number | undefined => (last.last ? undefined : last.pageNumber + 1)

/** Pages gardées en mémoire par une liste infinie : au-delà, les plus anciennes sont relues au besoin. */
export const MAX_PAGES = 10

/**
 * Lecture d'une liste paginée Spring, à étaler dans `infiniteQueryOptions` : page 0 d'abord, page suivante par
 * `nextPage`, `MAX_PAGES` en mémoire. `fetch` absent (identifiant manquant) : `skipToken`. La fonction de lecture est
 * typée ici, pas déduite du rappel de pagination : `data.pages` reste un `TPage[]` (`SearchResponse<T>[]`), même avec
 * `skipToken`.
 */
export function pageQuery<TPage extends Pick<SearchResponse<unknown>, 'last' | 'pageNumber'>>(
  fetch: ((page: number, signal: AbortSignalLike) => Promise<TPage>) | undefined,
): PageQuery<TPage> {
  return {
    queryFn: fetch ? ({ pageParam, signal }) => fetch(pageParam, signal) : skipToken,
    initialPageParam: 0,
    getNextPageParam: nextPage,
    maxPages: MAX_PAGES,
  }
}

/** Options de pagination produites par `pageQuery`. */
export interface PageQuery<TPage> {
  queryFn: QueryFunction<TPage, QueryKey, number> | SkipToken
  initialPageParam: number
  getNextPageParam: GetNextPageParamFunction<number, TPage>
  maxPages: number
}

/**
 * `placeholderData` qui garde les résultats précédents tant qu'ils concernent la même ressource (même joueur, même
 * sens de liste…) : un changement de filtre ne vide pas l'écran, un changement de ressource si.
 */
export function keepPreviousWhen<TData, TKey>(sameResource: (previousKey: TKey) => boolean) {
  return (previous: TData | undefined, previousQuery: { queryKey: TKey } | undefined) =>
    previousQuery && sameResource(previousQuery.queryKey) ? previous : undefined
}
