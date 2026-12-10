import type { ReadParams } from '../../../core/catalog/catalog.js'
import { readCatalog } from '../../../core/catalog/read-catalog.js'
import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { cardViewOf } from '../../topics/domain/topic-card.js'
import type { TopicCardView, TopicSort } from '../../topics/types.js'
import { HOME_RAIL_SIZE } from '../domain/for-you.js'

/** Un rail commun de l'Accueil : la première page du catalogue publié pour ce tri. */
export async function getTopicRail(
  http: HttpClient,
  sort: TopicSort,
  signal?: AbortSignalLike,
): Promise<TopicCardView[]> {
  const page = await readCatalog(http, 'topics', { sort, page: 0, size: HOME_RAIL_SIZE }, signal)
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
  const cards = await readCatalog(
    http,
    'recommended-topics',
    {
      interests: [...interests] as ReadParams<'recommended-topics'>['interests'],
      exclude: exclude.length > 0 ? [...exclude] : undefined,
      perCategory,
    },
    signal,
  )
  return cards.map(cardViewOf)
}
