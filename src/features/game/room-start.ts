import { useState } from 'react'
import { ROOM_START_MS } from './domain/constants.js'
import { roomStartOf } from './domain/room.js'
import type { RoomScreen } from './types.js'

export interface RoomStart {
  /** Les deux joueurs sont là : la partie part seule, sauf annulation. */
  starting: boolean
  /** Temps laissé pour annuler, en ms ; entier tant qu'il ne court pas. */
  countdown: number
  /** Le temps court : l'arrivée du dernier joueur est finie. */
  running: boolean
  /** À appeler quand cette arrivée est finie à l'écran. */
  onReady: () => void
}

/**
 * Le départ annoncé d'un salon ([parties](docs/api/parties.md#salles)). Le temps pour annuler court une fois l'arrivée jouée, et
 * finit à l'heure du serveur ; un départ déjà annoncé à l'ouverture de l'écran court aussitôt. Un joueur qui ressort
 * l'arrête, et son retour en annonce un autre.
 */
export function useRoomStart(
  room: Pick<RoomScreen, 'origin' | 'state'>,
  { serverNow }: { serverNow: () => number },
): RoomStart {
  const startsAt = roomStartOf(room)
  const counted = () =>
    startsAt === null ? null : { startsAt, countdown: Math.min(ROOM_START_MS, Math.max(0, startsAt - serverNow())) }
  const [counting, setCounting] = useState(counted)
  const running = counting !== null && counting.startsAt === startsAt
  return {
    starting: startsAt !== null,
    countdown: running ? counting.countdown : ROOM_START_MS,
    running,
    onReady: () => setCounting(counted()),
  }
}
