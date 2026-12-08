import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Abonnés et abonnements d'un joueur (`player-popularity`) ; `null` tant que personne n'est relié à lui. */
export type PlayerPopularityResponse = QueryPayload<'player-popularity'>
export type PlayerPopularityEvent = QueryEventOf<'player-popularity'>

/** Réducteur de `player-popularity` : l'événement porte l'état entier. */
export const onPlayerPopularityEvent = (
  popularity: PlayerPopularityResponse,
  event: PlayerPopularityEvent,
): PlayerPopularityResponse => ({
  ...popularity,
  followers: event.payload.followers,
  following: event.payload.following,
})

/** Les compteurs d'un joueur, zéro sans popularité. */
export const countsOf = (popularity: PlayerPopularityResponse | null | undefined) => ({
  followers: popularity?.followers ?? 0,
  following: popularity?.following ?? 0,
})
