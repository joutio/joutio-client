import { useState } from 'react'
import { duelSidesOf, type DuelSides } from './domain/faces.js'
import { useRoomPresence } from './presence.js'
import { useDuelScreen, useRoomScreen } from './screens.js'

export interface RoomDuel {
  /** `null` tant que rien n'est tranché ; puis la partie, ou le salon (`gameId` nul), seul à gérer absence et échecs. */
  destination: { gameId: string | null } | null
  /** La suite peut être dévoilée. */
  ready: boolean
  faces: DuelSides | null
}

/**
 * Le duel d'un salon lancé par un appariement ou contre le robot, attendu sans montrer le salon : le joueur y est présent jusqu'à ce que la suite soit
 * connue : la partie, ou le salon quand le serveur le dit échoué ou expiré (adversaire absent). Il sort dans le rendu même qui la donne, avant que le salon, s'il s'ouvre, ne le fasse rentrer.
 */
export function useRoomDuel(roomId: string, playerId: string): RoomDuel {
  const room = useRoomScreen(roomId)
  const [destination, setDestination] = useState<RoomDuel['destination']>(null)
  const { refusal } = useRoomPresence(roomId, { active: destination === null })
  const state = room.data?.state
  const ended = state?.status === 'FAILED' || state?.status === 'CANCELLED' || state?.status === 'EXPIRED'
  const unreadable = room.data === undefined && room.isError
  const givenUp = ended || unreadable || refusal !== null
  if (destination === null && state?.gameId) setDestination({ gameId: state.gameId })
  else if (destination === null && givenUp) setDestination({ gameId: null })

  const duel = useDuelScreen(destination?.gameId ?? null)
  const read = duel.data !== undefined || duel.isError

  return {
    destination,
    ready: destination !== null && (destination.gameId === null || read),
    faces: duel.data ?? (room.data ? duelSidesOf(room.data, playerId) : null),
  }
}
