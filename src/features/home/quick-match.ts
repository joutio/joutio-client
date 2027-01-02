import { useQuery } from '@tanstack/react-query'
import { useAction } from '../../core/action/use-action.js'
import { searchingKey, type SearchesSignal } from '../../core/realtime/searching.js'
import { useShellScreen } from './screens.js'

const pushedOnly = () => Promise.reject<SearchesSignal>(new Error('searches are only pushed by the realtime feed'))

/**
 * Être visible ou non dans Jouer, et sur quel sujet (`null` au hasard) ; gardé d'une visite à l'autre. Comme ceux de l'alerte, les changements
 * partent l'un après l'autre : le dernier choix reste le dernier.
 */
export const useUpdateQuickMatchPreferences = () =>
  useAction('put', '/api/me/quick-match/preferences', { scope: { id: 'quick-match-preferences' } })

/** « Me prévenir » pendant cette durée ; déjà demandé, repart pour elle. */
export const useStartSeekerAlert = () => useAction('put', '/api/me/seeker-alert', { scope: { id: 'seeker-alert' } })
/** Ne plus être prévenu. */
export const useStopSeekerAlert = () => useAction('delete', '/api/me/seeker-alert', { scope: { id: 'seeker-alert' } })

/**
 * L'éclair de la barre et les réglages de Jouer : sa carte, s'il est visible et sur quel sujet, s'il est prévenu, et combien d'autres sont là.
 * Ce nombre est le plus récent de deux : celui de la coque, lue à chaque connexion, et celui poussé à tous ensuite. `undefined` avant la
 * première lecture.
 */
export function useQuickMatch() {
  const shell = useShellScreen()
  const pushed = useQuery<SearchesSignal>({ queryKey: searchingKey, queryFn: pushedOnly, enabled: false })
  if (!shell.data) return undefined
  const { card, visible, topic, quickMatchId, alert } = shell.data.quickMatch
  const { waitingPlayers } = pushed.data && pushed.dataUpdatedAt >= shell.dataUpdatedAt ? pushed.data : shell.data
  return {
    /** Sa carte, telle que les autres la voient. */
    card,
    /** Les autres peuvent le choisir quand il est dans Jouer. */
    visible,
    /** Le sujet sur lequel on le choisit ; `null` au hasard. */
    topic,
    quickMatchId,
    /** Il est prévenu de chaque joueur qui cherche. */
    alerted: alert.until !== null,
    /** La durée de son alerte, ou la dernière choisie. */
    alertDuration: alert.duration,
    /** Combien d'autres joueurs sont là. */
    waiting: Math.max(0, waitingPlayers - (quickMatchId === null ? 0 : 1)),
  }
}
