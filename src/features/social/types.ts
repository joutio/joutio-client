export type ContactDirection = 'following' | 'followers'

/**
 * Une liste de personnes : abonnements ou abonnés d'un joueur, les plus récemment suivis d'abord, ni tri ni recherche
 * (ADR backend 0003). Chaque ligne est un id, composé par `useContactCard`.
 */
export interface ContactsList {
  userId: string | undefined
  direction: ContactDirection
}

/** `GET /api/profiles/{id}/following|followers` (player) : une page d'ids. */
export interface FollowPage {
  userIds: string[]
  page: number
  size: number
  total: number
}
