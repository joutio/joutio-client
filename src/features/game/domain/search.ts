import type { MatchmakingState, SearchesScreen, SeekerCard, SearchItem } from '../types.js'

type SearchState = Pick<MatchmakingState, 'startedAt' | 'deadlineAt'>

/** Un joueur à choisir : il cherche, jusqu'à `deadlineAt`, ou il a ouvert une partie rapide, sans échéance. */
export interface WaitingPlayer extends SearchState {
  /** L'identifiant de sa recherche ou de sa partie rapide. */
  key: string
  quickMatch: boolean
  seeker: SeekerCard
  topic: SearchItem['topic']
}

/** Ceux dont le temps est compté d'abord, puis les parties rapides ; chacun dans l'ordre du serveur. */
export const waitingPlayersOf = ({ searches, quickMatches }: SearchesScreen): WaitingPlayer[] => [
  ...searches.map(({ matchmakingId, ...search }) => ({ ...search, key: matchmakingId, quickMatch: false })),
  ...quickMatches.map(({ quickMatchId, seeker, topic }) => ({
    key: quickMatchId,
    quickMatch: true,
    seeker,
    topic,
    startedAt: null,
    deadlineAt: null,
  })),
]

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
export const winRateOf = ({ wins, duels }: Pick<SeekerCard, 'wins' | 'duels'>): number | null =>
  duels === 0 ? null : wins / duels

const REFUSALS: Readonly<Record<string, 'TAKEN' | 'OVER'>> = {
  'urn:joutio:matchmaking:opponentAlreadyFound': 'TAKEN',
  'urn:joutio:quickMatch:alreadyJoined': 'TAKEN',
  'urn:joutio:matchmaking:ended': 'OVER',
  'urn:joutio:matchmaking:notFound': 'OVER',
  'urn:joutio:quickMatch:unavailable': 'OVER',
  'urn:joutio:quickMatch:notFound': 'OVER',
}

/** Pourquoi un joueur ne peut plus être choisi : `TAKEN`, un autre l'a eu ; `OVER`, il n'attend plus. `null` : un autre échec. */
export const searchRefusalOf = (problemType: string | undefined): 'TAKEN' | 'OVER' | null =>
  REFUSALS[problemType ?? ''] ?? null
