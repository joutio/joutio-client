import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Les compteurs d'abonnements d'un joueur (`follow-counts`). */
export type FollowCountsResponse = QueryPayload<'follow-counts'>
