/** Contrats communs de la surface du serveur (`docs/api/`), indépendants d'un domaine. */

export type Language = 'fr' | 'en'

/** Erreur HTTP normalisée (ProblemDetail RFC 7807 du serveur). */
export interface ApiError {
  message: string
  statusCode?: number
  /** La requête n'a pas atteint le serveur (hors ligne, échec de `fetch`, délai dépassé) : posé par l'app. */
  network?: boolean
  title?: string
  detail?: string
  /** URI du problème (ex. `urn:joutio:authorization:accountSuspended`). */
  type?: string
  /** Propriétés propres au problème (ex. `limit`, `published`, `topicId` pour les limites du plan). */
  context?: Record<string, unknown>
}

/** Tri appliqué à une page (`SortResponse` du SDK). */
export interface SortResponse {
  property: string
  direction: 'ASC' | 'DESC'
}

/** Page d'une recherche du serveur (`SearchResponse` du SDK) ; `pageNumber` part de zéro. */
export interface SearchResponse<T> {
  content: T[]
  pageNumber: number
  pageSize: number
  totalElements: number
  totalPages: number
  sorts: SortResponse[]
  first: boolean
  last: boolean
  empty: boolean
}
