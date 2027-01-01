import type { MatchmakingState, SearchItem } from '../types.js'

type SearchState = Pick<MatchmakingState, 'startedAt' | 'deadlineAt'>

/** Durée de la recherche, telle que le serveur l'a démarrée ; `null` tant qu'elle est en préparation. */
export function searchSecondsOf(state: SearchState): number | null {
  if (!state.startedAt || !state.deadlineAt) return null
  return Math.round((Date.parse(state.deadlineAt) - Date.parse(state.startedAt)) / 1000)
}

/** Secondes à afficher à l'instant serveur `now` : jamais plus que la durée, que l'horloge peut précéder de peu. */
export function searchSecondsLeftOf(state: SearchState, now: number): number | null {
  const duration = searchSecondsOf(state)
  if (duration === null || !state.deadlineAt) return null
  return Math.min(duration, Math.max(0, Math.ceil((Date.parse(state.deadlineAt) - now) / 1000)))
}

/** Part de duels gagnés, de 0 à 1 ; `null` sans aucun duel. */
export const winRateOf = ({ wins, duels }: Pick<SearchItem, 'wins' | 'duels'>): number | null =>
  duels === 0 ? null : wins / duels

/** Pourquoi une recherche ne peut plus être choisie : `TAKEN`, un autre l'a eue ; `OVER`, ce joueur ne cherche plus. `null` : un autre échec. */
export function searchRefusalOf(problemType: string | undefined): 'TAKEN' | 'OVER' | null {
  if (problemType === 'urn:joutio:matchmaking:opponentAlreadyFound') return 'TAKEN'
  if (problemType === 'urn:joutio:matchmaking:ended' || problemType === 'urn:joutio:matchmaking:notFound') return 'OVER'
  return null
}
