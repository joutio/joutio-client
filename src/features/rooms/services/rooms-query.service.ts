import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { RoomResponse } from '../domain/room-resource.js'

/** Salles non terminales du joueur connecté, lues une fois ; chacune se suit ensuite par `room`. */
export async function getMyRooms(http: HttpClient, signal?: AbortSignalLike): Promise<RoomResponse[]> {
  return http.get<RoomResponse[]>('/api/rooms', { signal })
}
