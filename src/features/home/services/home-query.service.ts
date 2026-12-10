import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import { cardViewOf } from '../../topics/domain/topic-card.js'
import type { TopicCardResponse, TopicCardView, TopicSort } from '../../topics/types.js'
import { HOME_RAIL_SIZE } from '../domain/for-you.js'

/** Un rail commun de l'Accueil : la première page du catalogue publié pour ce tri. */
export async function getTopicRail(
  http: HttpClient,
  sort: TopicSort,
  signal?: AbortSignalLike,
): Promise<TopicCardView[]> {
  const page = await http.get<SearchResponse<TopicCardResponse>>('/api/topics', {
    query: { sort, page: 0, size: HOME_RAIL_SIZE },
    signal,
  })
  return page.content.map(cardViewOf)
}

/**
 * Sujets recommandés pour des centres d'intérêt (1 à 3) : jusqu'à `perCategory` sujets par univers, groupés dans
 * l'ordre des intérêts, hors `exclude` (les sujets suivis).
 */
export async function getRecommendedTopics(
  http: HttpClient,
  interests: readonly string[],
  exclude: readonly string[],
  perCategory: number,
  signal?: AbortSignalLike,
): Promise<TopicCardView[]> {
  const cards = await http.get<TopicCardResponse[]>('/api/topics/recommended', {
    query: { interests: interests.join(','), exclude: exclude.length > 0 ? exclude.join(',') : undefined, perCategory },
    signal,
  })
  return cards.map(cardViewOf)
}
