import { readCatalog } from '../../../core/catalog/read-catalog.js'
import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import { playerGameOf } from '../../game/domain/game-result.js'
import type { HistoryFilters, HistoryFilterState, PlayerGameEntry } from '../types.js'

/** Endpoints des profils de joueurs. */

/** 20 parties par page (`historique.md` § 5). */
export const HISTORY_PAGE_SIZE = 20

export const DEFAULT_HISTORY_FILTERS: HistoryFilterState = {
  outcome: 'ALL',
  sort: 'RECENT',
}

/** Une page de l'historique d'un joueur (game) et l'XP de ses parties (profile), filtrée et paginée. */
export async function getHistoryPage(
  http: HttpClient,
  userId: string,
  filters: HistoryFilters,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<SearchResponse<PlayerGameEntry>> {
  const history = await readCatalog(
    http,
    'player-games',
    {
      userId,
      topicId: filters.topicId,
      opponentId: filters.opponentId,
      opponentType: filters.opponentType,
      outcome: filters.outcome === 'ALL' ? undefined : filters.outcome,
      sort: filters.sort,
      page: pageIndex,
      size: HISTORY_PAGE_SIZE,
    },
    signal,
  )
  const ids = history.content.map((game) => game.gameId)
  const xp = ids.length ? await readCatalog(http, 'player-games-xp', { userId, ids }, signal) : []
  const xpById = new Map(xp.map((entry) => [entry.gameId, entry.xp]))
  return {
    ...history,
    content: history.content.map((game) => ({ ...playerGameOf(game, userId), xp: xpById.get(game.gameId) ?? null })),
  }
}
