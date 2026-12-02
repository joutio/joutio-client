import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { TopicRefView } from '../types.js'

/** Un sujet en ressource (`topic`, ADR 0002) : l'état de son agrégat, valeur entière à chaque changement. */
export type TopicResponse = QueryPayload<'topic'>

/** Les compteurs d'un sujet (`topic-stats`). */
export type TopicStatsResponse = QueryPayload<'topic-stats'>

/** Référence d'un sujet pour une ligne (nom, univers, visuels) : vide tant que sa ressource n'est pas lue. */
export const topicRefOf = (topicId: string, topic: TopicResponse | null | undefined): TopicRefView => ({
  topicId,
  names: topic?.names ?? {},
  category: topic?.category ?? null,
  imageUrl: topic?.imageUrl ?? null,
  pictogramUrl: topic?.pictogramUrl ?? null,
  official: topic?.official ?? false,
})
