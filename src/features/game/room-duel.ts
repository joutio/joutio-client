import { useState } from 'react'
import { duelSidesOf, type DuelSides } from './domain/faces.js'
import { PREPARATION_STEPS, preparationStep } from './domain/preparation.js'
import { useRoomPresence } from './presence.js'
import { useDuelScreen, useRoomScreen } from './screens.js'

export interface RoomDuel {
  /** `null` tant que rien n'est tranché ; puis la partie, ou aucune (`gameId` nul) : la raison se lit par `duelAbortOf`. */
  destination: { gameId: string | null } | null
  /** La suite peut être dévoilée. */
  ready: boolean
  /** Avancée de la préparation, de 0 à 1 : elle ne recule jamais, et n'atteint 1 que la partie prête. */
  progress: number
  faces: DuelSides | null
}

/**
 * Le duel d'un salon lancé par un appariement ou contre le robot, attendu sans montrer le salon : le joueur y est présent jusqu'à ce que la suite soit
 * connue : la partie, ou aucune quand le serveur dit le salon annulé, échoué ou expiré (adversaire absent). Il sort dans le rendu même qui la donne.
 */
export function useRoomDuel(roomId: string, playerId: string): RoomDuel {
  const room = useRoomScreen(roomId)
  const [destination, setDestination] = useState<RoomDuel['destination']>(null)
  const { refusal } = useRoomPresence(roomId, { active: destination === null })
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

  // Une part par étape du salon, une dernière pour la lecture de la partie ; la partie créée, il ne manque qu'elle.
  const parts = PREPARATION_STEPS.length + 1
  const current = destination?.gameId ? PREPARATION_STEPS.length : state ? Math.min(preparationStep(state.status) + 1, PREPARATION_STEPS.length) : 0
  const [reached, setReached] = useState(0)
  if (current > reached) setReached(current)

  return {
    destination,
    ready,
    progress: ready && destination?.gameId ? 1 : Math.max(reached, current) / parts,
    faces: duel.data ?? (room.data ? duelSidesOf(room.data, playerId) : null),
  }
}
