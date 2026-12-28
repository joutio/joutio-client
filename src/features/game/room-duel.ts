import { useState } from 'react'
import { duelSidesOf, type DuelSides } from './domain/faces.js'
import { useRoomPresence } from './presence.js'
import { useDuelScreen, useRoomScreen } from './screens.js'

export interface RoomDuel {
  /** `null` tant que rien n'est tranché ; puis la partie, ou aucune (`gameId` nul) : la raison se lit par `duelAbortOf`. */
  destination: { gameId: string | null } | null
  /** La suite peut être dévoilée. */
  ready: boolean
  /** Avancée de la préparation : 0, puis 0,5 la partie créée, puis 1 la partie lue. */
  progress: number
  faces: DuelSides | null
}

/**
 * Le duel d'un salon lancé par un appariement ou contre le robot, attendu sans montrer le salon : le joueur y est présent jusqu'à ce que la suite soit
 * connue : la partie, ou aucune quand le serveur dit le salon annulé, échoué ou expiré (adversaire absent). Il sort dans le rendu même qui la donne.
 * `enter` : à faux, le salon est lu sans y entrer, donc la partie ne se prépare pas encore.
 */
export function useRoomDuel(roomId: string, playerId: string, { enter }: { enter: boolean }): RoomDuel {
  const room = useRoomScreen(roomId)
  const [destination, setDestination] = useState<RoomDuel['destination']>(null)
  const { refusal } = useRoomPresence(roomId, { active: enter && destination === null })
  const state = room.data?.state
  const ended = state?.status === 'FAILED' || state?.status === 'CANCELLED' || state?.status === 'EXPIRED'
  const unreadable = room.data === undefined && room.isError
  // Un refus d'entrer attend la lecture du salon, qui dit pourquoi (annulé, expiré).
  const givenUp = ended || unreadable || (refusal !== null && state !== undefined)
  if (destination === null && state?.gameId) setDestination({ gameId: state.gameId })
  else if (destination === null && givenUp) setDestination({ gameId: null })

  const duel = useDuelScreen(destination?.gameId ?? null)
  const read = duel.data !== undefined || duel.isError
  const ready = destination !== null && (destination.gameId === null || read)

  return {
    destination,
    ready,
    // La moitié quand la partie existe, le tout quand la suite est connue : la partie lue, ou pas de partie.
    progress: destination === null ? 0 : ready ? 1 : 0.5,
    faces: duel.data ?? (room.data ? duelSidesOf(room.data, playerId) : null),
  }
}
