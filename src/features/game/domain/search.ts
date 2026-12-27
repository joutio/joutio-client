import type { MatchmakingScreen } from '../types.js'

type SearchState = MatchmakingScreen['state']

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
