import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Abonnés et abonnements d'un joueur (`player-popularity`) ; `null` tant que personne n'est relié à lui. */
export type PlayerPopularityResponse = QueryPayload<'player-popularity'>

/** Les compteurs d'un joueur, zéro sans popularité. */
export const countsOf = (popularity: PlayerPopularityResponse | null | undefined) => ({
  followers: popularity?.followers ?? 0,
  following: popularity?.following ?? 0,
})
