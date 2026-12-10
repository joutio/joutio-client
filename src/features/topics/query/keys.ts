import type { InfiniteData, QueryKey } from '@tanstack/react-query'
import { typed } from '../../../core/query/keys.js'
import type { TopicFollowResponse, TopicResponse } from '../domain/topic-resource.js'
import type {
  CatalogueFilters,
  RankingFilters,
  TopicBoardResponse,
  TopicFacetsView,
  TopicPage,
  TopicScope,
} from '../types.js'

/** Clés des sujets : catalogue (`list`, `facets`) et lectures non vivantes d'un sujet (`detail`), sous la même racine. */
export const topicKeys = {
  root: ['topics'] as const,
  /** Toutes les pages du catalogue, quels que soient les filtres. */
  lists: () => ['topics', 'list'] as const,
  list: (filters: CatalogueFilters) => typed<InfiniteData<TopicPage, number>>()(['topics', 'list', filters]),
  /** Filtres d'une clé de `lists()` (mise à jour de toutes les pages en cache). */
  listFilters: (key: QueryKey) => key[2] as CatalogueFilters,
  facets: (query: string, scope: TopicScope) => typed<TopicFacetsView>()(['topics', 'facets', { query, scope }]),
  /** Suivis en cours du joueur (lecture `followed-topics`), lus à l'ouverture. */
  followed: (userId: string | undefined) => typed<TopicFollowResponse[]>()(['topics', 'followed', userId]),
  /** Tous les « Mes sujets » en cache (préfixe). */
  mines: () => ['topics', 'mine'] as const,
  /** Sujets dont le joueur est membre (lecture `my-topics`), lus à l'ouverture. */
  mine: (userId: string | undefined) => typed<TopicResponse[]>()(['topics', 'mine', userId]),
  /** Tout ce qui concerne un sujet (préfixe). */
  detail: (topicId: string | undefined) => ['topics', 'detail', topicId] as const,
  rank: (topicId: string | undefined) => typed<number | null>()(['topics', 'detail', topicId, 'rank']),
  completion: (topicId: string | undefined) => typed<number>()(['topics', 'detail', topicId, 'completion']),
  leaderboard: (topicId: string | undefined) =>
    typed<TopicBoardResponse>()(['topics', 'detail', topicId, 'leaderboard']),
  board: (topicId: string | undefined, filters: RankingFilters) =>
    typed<InfiniteData<TopicBoardResponse, number>>()(['topics', 'detail', topicId, 'board', filters]),
}
