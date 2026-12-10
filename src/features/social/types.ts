export type ContactDirection = 'following' | 'followers'

/**
 * Une liste de personnes : abonnements ou abonnés d'un joueur, les plus récemment suivis d'abord, ni tri ni recherche
 * (ADR backend 0003). Chaque ligne est un id, composé par `useContactCard`.
 */
export interface ContactsList {
  userId: string | undefined
  direction: ContactDirection
}
