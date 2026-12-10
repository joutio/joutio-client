import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import { cardViewOf } from '../domain/topic-card.js'
import type { TopicFollowResponse, TopicResponse } from '../domain/topic-resource.js'
import type {
  CatalogueFilters,
  RankingFilters,
  TopicBoardResponse,
  TopicCardResponse,
  TopicCardView,
  TopicFacetsView,
  TopicPage,
  TopicScope,
  TopicSort,
} from '../types.js'

export const PAGE_SIZE = 20

/** Page complète des classements : 20 joueurs par page. */
export const RANKING_SIZE = 20

/** Tri par défaut du catalogue (Sujets, feuille de défi). */
export const DEFAULT_TOPIC_SORT: TopicSort = 'POPULAR'

/** Tous les classements : depuis toujours, monde entier par défaut, comme l'onglet de la Fiche sujet (2026-11-06). */
export const DEFAULT_RANKING_FILTERS: Pick<RankingFilters, 'period' | 'scope'> = { period: 'ALL_TIME', scope: 'WORLD' }

/** Suivis en cours du joueur connecté, les plus récents d'abord ; chacun se suit ensuite par `topic-follow`. */
export async function getFollowedTopics(http: HttpClient, signal?: AbortSignalLike): Promise<TopicFollowResponse[]> {
  return http.get<TopicFollowResponse[]>('/api/topics/followed', { signal })
}

/** Sujets dont le joueur connecté est membre, brouillons compris ; chacun se suit ensuite par `topic`. */
export async function getMyTopics(http: HttpClient, signal?: AbortSignalLike): Promise<TopicResponse[]> {
  return http.get<TopicResponse[]>('/api/topics/mine', { signal })
}

/** Rang du joueur dans le classement depuis toujours du sujet ; `null` s'il n'y figure pas (`204`). */
export async function getTopicRank(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<number | null> {
  const rank = await http.get<{ rank: number } | null | undefined>(`/api/topics/${segment(topicId)}/rank`, { signal })
  return rank?.rank ?? null
}

/** Questions distinctes du sujet auxquelles le joueur a répondu. */
export async function getTopicCompletion(http: HttpClient, topicId: string, signal?: AbortSignalLike): Promise<number> {
  return http.get<number>(`/api/topics/${segment(topicId)}/completion`, { signal })
}

/** Classement de la Fiche sujet : depuis toujours, monde entier, les dix premiers. */
export async function getTopicLeaderboard(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<TopicBoardResponse> {
  return http.get<TopicBoardResponse>(`/api/topics/${segment(topicId)}/leaderboard`, {
    query: { period: 'ALL_TIME', scope: 'WORLD', page: 0, size: 10 },
    signal,
  })
}

const page = (
  http: HttpClient,
  filters: CatalogueFilters,
  category: string | undefined,
  index: number,
  signal?: AbortSignalLike,
) =>
  http.get<SearchResponse<TopicCardResponse>>('/api/topics', {
    query: {
      q: filters.query || undefined,
      category,
      followed: filters.followed || undefined,
      sort: filters.sort,
      page: index,
      size: filters.size ?? PAGE_SIZE,
    },
    signal,
  })

/** Ordre d'une page fusionnée quand le tri est connu côté client ; sinon on garde l'alternance du serveur. */
const compare: Partial<Record<TopicSort, (a: TopicCardView, b: TopicCardView) => number>> = {
  POPULAR: (a, b) => b.followersCount - a.followersCount,
}

/**
 * Une page du catalogue. **Écarts BFF mockés** (`sujets.md` § 5) : `GET /api/topics` ne prend qu'un univers et ne
 * sait pas exclure les sujets suivis. Plusieurs univers : une requête par univers, fusionnées page par page.
 * « Masquer les sujets suivis » s'applique au rendu (`useCatalogue`), avec le suivi du lecteur.
 */
export async function getCataloguePage(
  http: HttpClient,
  filters: CatalogueFilters,
  index: number,
  signal?: AbortSignalLike,
): Promise<TopicPage> {
  const categories = filters.categories.length > 0 ? filters.categories : [undefined]
  const pages = await Promise.all(categories.map((category) => page(http, filters, category, index, signal)))
  let topics = pages.flatMap((result) => result.content.map(cardViewOf))
  const sorter = compare[filters.sort]
  if (pages.length > 1 && sorter) topics = [...topics].sort(sorter)
  return { topics, last: pages.every((result) => result.last), page: index }
}

/** Nombre de sujets par univers pour une recherche (facettes). */
export async function getFacets(
  http: HttpClient,
  query: string,
  scope: TopicScope,
  signal?: AbortSignalLike,
): Promise<TopicFacetsView> {
  return http.get<TopicFacetsView>('/api/topics/facets', {
    query: { q: query || undefined, followed: scope === 'FOLLOWED' || undefined },
    // « Mes sujets » se compte côté client (`myTopicsFacets`).
    signal,
  })
}

/** Page complète des classements (`classements.md`) : période, portée et pagination. */
export async function getLeaderboardPage(
  http: HttpClient,
  topicId: string,
  filters: RankingFilters,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<TopicBoardResponse> {
  return http.get<TopicBoardResponse>(`/api/topics/${segment(topicId)}/leaderboard`, {
    query: {
      period: filters.period,
      scope: filters.scope,
      month: filters.period === 'MONTHLY' ? filters.month : undefined,
      page: pageIndex,
      size: RANKING_SIZE,
    },
    signal,
  })
}
