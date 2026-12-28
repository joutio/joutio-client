import { useEffect, useState } from 'react'
import { READY_CAP_MS, TRANSITION_GRACE_MS } from './domain/constants.js'
import { duelSidesOf, type DuelSides } from './domain/faces.js'
import { placeOf } from './domain/room.js'
import { useRoomPresence } from './presence.js'
import { useDuelReady, type DuelReadyOptions } from './ready.js'
import { useDuelScreen, useRoomScreen } from './screens.js'

// Ni DOM ni Node dans ce paquet : les minuteurs sont ceux de la plateforme.
declare function setTimeout(callback: () => void, ms: number): unknown
declare function clearTimeout(timer: unknown): void

export interface RoomDuel {
  /** `null` tant que rien n'est tranché ; puis la partie, sa manche 1 fixée, ou aucune (`gameId` nul) : la raison se lit par `duelAbortOf`. */
  destination: { gameId: string | null } | null
  /** Avancée de la préparation : 0, 0,25 entré dans le salon, 0,5 la partie créée, 0,75 prêt, 1 quand la suite est connue. */
  progress: number
  faces: DuelSides | null
}

/**
 * Le duel d'un salon, attendu sans montrer le salon : le joueur y est présent jusqu'à ce que la partie existe, puis se dit
 * prêt (`useDuelReady`). La suite est connue quand la manche 1 a son heure, ou quand il n'y aura pas de partie : salon
 * annulé, échoué ou expiré, ou partie annulée faute d'un joueur prêt.
 * `enter` : à faux, le salon est lu sans y entrer, donc la partie ne se prépare pas encore.
 */
export function useRoomDuel(roomId: string, playerId: string, { enter, inPlace, loadImage }: { enter: boolean } & DuelReadyOptions): RoomDuel {
  const room = useRoomScreen(roomId)
  const [gameId, setGameId] = useState<string | null>(null)
  const [destination, setDestination] = useState<RoomDuel['destination']>(null)
  const open = gameId === null && destination === null
  const { refusal } = useRoomPresence(roomId, { active: enter && open })
  const state = room.data?.state
  const ended = state?.status === 'FAILED' || state?.status === 'CANCELLED' || state?.status === 'EXPIRED'
  const unreadable = room.data === undefined && room.isError
  // Un refus d'entrer attend la lecture du salon, qui dit pourquoi (annulé, expiré).
  const givenUp = ended || unreadable || (refusal !== null && state !== undefined)
  if (open && state?.gameId) setGameId(state.gameId)
  else if (open && givenUp) setDestination({ gameId: null })

  const duel = useDuelScreen(gameId)
  const ready = useDuelReady(duel.data, { inPlace, loadImage })
  const game = duel.data?.state
  if (gameId !== null && destination === null) {
    if (game?.status === 'CANCELED') setDestination({ gameId: null })
    // Illisible : l'arène le dira.
    else if (duel.isError || game?.status === 'FINISHED' || game?.rounds.some((round) => round.introAt != null)) setDestination({ gameId })
  }

  // La manche 1 ou l'annulation arrive par le fil ; passé le délai du serveur, la partie est relue.
  const awaiting = game !== undefined && destination === null
  const { refetch } = duel
  useEffect(() => {
    if (!awaiting) return
    const timer = setTimeout(() => void refetch(), READY_CAP_MS + TRANSITION_GRACE_MS)
    return () => clearTimeout(timer)
  }, [awaiting, refetch])

  const entered = state !== undefined && placeOf(state, playerId)?.present === true
  return {
    destination,
    progress: destination !== null ? 1 : ready ? 0.75 : gameId !== null ? 0.5 : entered ? 0.25 : 0,
    faces: duel.data ?? (room.data ? duelSidesOf(room.data, playerId) : null),
  }
}
