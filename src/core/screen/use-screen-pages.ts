import { useInfiniteQuery } from '@tanstack/react-query'
import { request } from '../api/request.js'
import type { ApiParams, ApiPath, ApiResponse } from '../api/types.js'
import type { ApiError, SearchResponse } from '../types/common.js'
import { useJoutio } from '../runtime/context.js'
import { screenPagesKey } from './keys.js'
import { useVisible, type ScreenOptions } from './use-screen.js'

/** Pages gardées en mémoire : au-delà, les plus anciennes sont relues au besoin. */
export const MAX_PAGES = 10

type PagedPath = ApiPath<'get'>

export interface ScreenPagesOptions<P extends PagedPath> extends ScreenOptions {
  /** La page que porte l'écran (`screen => screen.questions`). */
  pageOf: (screen: ApiResponse<'get', P>) => Pick<SearchResponse<unknown>, 'last' | 'pageNumber'>
}

/**
 * Un écran dont une liste est paginée : chaque page est l'écran entier relu à `?page=n` (en-tête et page). Mêmes
 * règles de relecture que `useScreen` ; un signal relit les pages chargées.
 */
export function useScreenPages<P extends PagedPath>(
  path: P,
  params: ApiParams<'get', P>,
  { triggers, enabled = true, scope, pageOf }: ScreenPagesOptions<P>,
) {
  const { http } = useJoutio()
  const visible = useVisible(scope)
  return useInfiniteQuery<
    ApiResponse<'get', P>,
    ApiError,
    { pages: ApiResponse<'get', P>[]; pageParams: number[] },
    ReturnType<typeof screenPagesKey<P>>,
    number
  >({
    queryKey: screenPagesKey(path, params),
    // Toujours une fonction, jamais `skipToken` : voir `useScreen`.
    queryFn: ({ pageParam, signal }) => {
      const { query } = params as { query?: Record<string, unknown> }
      return request(http, 'get', path, { ...params, query: { ...query, page: pageParam }, signal } as never)
    },
    enabled,
    initialPageParam: 0,
    getNextPageParam: (last) => {
      const page = pageOf(last)
      return page.last ? undefined : page.pageNumber + 1
    },
    maxPages: MAX_PAGES,
    meta: { triggers },
    subscribed: visible,
    placeholderData: (previous, previousQuery) => (previousQuery?.queryKey[1] === path ? previous : undefined),
  })
}

/** Les éléments de toutes les pages chargées, dans l'ordre. */
export const contentOfPages = <S, T>(pages: readonly S[] | undefined, pageOf: (screen: S) => { content: T[] }): T[] =>
  pages?.flatMap((page) => pageOf(page).content) ?? []
