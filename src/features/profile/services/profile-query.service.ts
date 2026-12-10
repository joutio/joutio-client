import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { GameResponse } from '../../game/domain/game-response.js'
import { playerGameOf } from '../../game/domain/game-result.js'
import type {
  ActivityView,
  BadgeCollectionView,
  HeadToHeadView,
  HistoryFilters,
  HistoryFilterState,
  PlayerGameEntry,
  TitlesResponse,
  TopicProgressEntry,
} from '../types.js'

/** Endpoints des profils de joueurs. */

export async function getActivity(http: HttpClient, userId: string, signal?: AbortSignalLike): Promise<ActivityView> {
  return http.get<ActivityView>(`/api/profiles/${segment(userId)}/activity`, { signal })
}

export async function getBadges(
  http: HttpClient,
  userId: string,
  signal?: AbortSignalLike,
): Promise<BadgeCollectionView> {
  return http.get<BadgeCollectionView>(`/api/profiles/${segment(userId)}/badges`, { signal })
}

export async function getPlayedTopics(
  http: HttpClient,
  userId: string,
  signal?: AbortSignalLike,
): Promise<TopicProgressEntry[]> {
  return http.get<TopicProgressEntry[]>(`/api/profiles/${segment(userId)}/topics`, { signal })
}

export async function getTitles(http: HttpClient, userId: string, signal?: AbortSignalLike): Promise<TitlesResponse> {
  return http.get<TitlesResponse>(`/api/profiles/${segment(userId)}/titles`, { signal })
}

export async function getHeadToHead(
  http: HttpClient,
  userId: string,
  against: string,
  signal?: AbortSignalLike,
): Promise<HeadToHeadView> {
  return http.get<HeadToHeadView>(`/api/profiles/${segment(userId)}/head-to-head`, { query: { against }, signal })
}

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
  const history = await http.get<SearchResponse<GameResponse>>(`/api/profiles/${segment(userId)}/games`, {
    query: {
      topicId: filters.topicId,
      opponentId: filters.opponentId,
      opponentType: filters.opponentType,
      outcome: filters.outcome === 'ALL' ? undefined : filters.outcome,
      sort: filters.sort,
      page: pageIndex,
      size: HISTORY_PAGE_SIZE,
    },
    signal,
  })
  const ids = history.content.map((game) => game.gameId)
  const xp = ids.length
    ? await http.get<{ gameId: string; xp: number | null }[]>(`/api/profiles/${segment(userId)}/games/xp`, {
        query: { ids: ids.join(',') },
        signal,
      })
    : []
  const xpById = new Map(xp.map((entry) => [entry.gameId, entry.xp]))
  return {
    ...history,
    content: history.content.map((game) => ({ ...playerGameOf(game, userId), xp: xpById.get(game.gameId) ?? null })),
  }
}
