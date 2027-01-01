import { useQuery } from '@tanstack/react-query'
import { useAction } from '../../core/action/use-action.js'
import { searchingKey, type SearchesSignal } from '../../core/realtime/searching.js'
import { useShellScreen } from './screens.js'

const pushedOnly = () => Promise.reject<SearchesSignal>(new Error('searches are only pushed by the realtime feed'))

/** Les actions de la partie rapide partent l'une après l'autre : la fermer juste après l'avoir ouverte ne se croise pas. */
const IN_TURN = { immediate: true, scope: { id: 'quick-match' } } as const

/** Être partant sur un sujet, `null` au hasard, ou en changer (`200` : `{ quickMatchId }`, à suivre par `useQuickMatchHost`). */
export const useOpenQuickMatch = () => useAction('put', '/api/me/quick-match', IN_TURN)
/** Ne plus être partant. */
export const useCloseQuickMatch = () => useAction('delete', '/api/me/quick-match', IN_TURN)
/** Présent, occupé ou absent : seul un joueur présent est montré aux autres. */
export const useBecomeAvailable = () => useAction('put', '/api/me/quick-match/availability', IN_TURN)

/**
 * L'éclair de la barre : sa carte, sa partie rapide s'il est partant, et combien d'autres attendent. Ce nombre est le plus récent de deux :
 * celui de la coque, lue à chaque connexion, et celui poussé à tous ensuite. `undefined` avant la première lecture.
 */
export function useQuickMatch() {
  const shell = useShellScreen()
  const pushed = useQuery<SearchesSignal>({ queryKey: searchingKey, queryFn: pushedOnly, enabled: false })
  if (!shell.data) return undefined
  const { card, quickMatchId, topic, availability } = shell.data.quickMatch
  const { waitingPlayers } = pushed.data && pushed.dataUpdatedAt >= shell.dataUpdatedAt ? pushed.data : shell.data
  return {
    /** Sa carte, telle que les autres la voient. */
    card,
    /** Il est partant. */
    ready: quickMatchId !== null,
    quickMatchId,
    /** Le sujet sur lequel il est partant ; `null` au hasard, ou s'il ne l'est pas. */
    topic,
    availability,
    /** Combien d'autres joueurs attendent un adversaire. */
    waiting: Math.max(0, waitingPlayers - (availability === 'PRESENT' ? 1 : 0)),
  }
}
