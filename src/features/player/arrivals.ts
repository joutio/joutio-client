import { useEffect } from 'react'
import { useJoutio } from '../../core/runtime/context.js'
import type { PlayerCard } from './types.js'

/**
 * Un joueur suivi arrive en ligne : `toast` le reçoit quand `visible` (l'app au premier plan, hors duel). Rien n'est gardé :
 * une arrivée manquée ne se rejoue pas.
 */
export function useArrivalToasts(visible: boolean, toast: (player: PlayerCard) => void) {
  const { realtime } = useJoutio()
  useEffect(
    () =>
      realtime.listen('presence', ({ player }) => {
        if (visible) toast(player)
      }),
    [realtime, toast, visible],
  )
}
