import { typed } from '../../../core/query/keys.js'
import type { RoomResponse } from '../domain/room-resource.js'

export const roomKeys = {
  /** Salles non terminales du joueur connecté (`/api/rooms`), lues à l'ouverture. */
  mine: (userId: string | undefined) => typed<RoomResponse[]>()(['rooms', 'mine', userId]),
}
