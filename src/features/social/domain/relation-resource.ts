import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** La relation d'un lecteur vers un joueur (`relation`, clé `lecteur:cible`) : abonnement, blocages. */
export type RelationResponse = QueryPayload<'relation'>

/** Clé de la relation de `viewerId` vers `targetId`. */
export const relationKey = (viewerId: string | null | undefined, targetId: string | null | undefined) =>
  viewerId && targetId && viewerId !== targetId ? `${viewerId}:${targetId}` : undefined
