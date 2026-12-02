import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Une salle en ressource (`room`, ADR 0002) : ses données, des ids pour le sujet et les joueurs. */
export type RoomResponse = QueryPayload<'room'>
/** Les salles non terminales d'un joueur (`rooms-by-player`). */
export type RoomsByPlayerResponse = QueryPayload<'rooms-by-player'>
/** Une salle entre dans la liste du joueur, ou en sort. */
export type RoomsByPlayerEvent = QueryEventOf<'rooms-by-player'>

/** Une salle entre dans la liste (à sa place si elle y est déjà), ou en sort. */
export function onRoomsByPlayerEvent(list: RoomsByPlayerResponse, event: RoomsByPlayerEvent): RoomsByPlayerResponse {
  switch (event.type) {
    case 'Added': {
      const room = event.payload.room
      const known = list.rooms.some((entry) => entry.roomId === room.roomId)
      return {
        ...list,
        rooms: known ? list.rooms.map((entry) => (entry.roomId === room.roomId ? room : entry)) : [...list.rooms, room],
      }
    }
    case 'Removed':
      return { ...list, rooms: list.rooms.filter((entry) => entry.roomId !== event.payload.roomId) }
  }
}

/**
 * L'autre joueur de la salle, vu par `me` : l'invité nommé ou le participant pour l'initiateur, l'initiateur pour les
 * autres. `null` pour un salon partagé que personne n'a encore rejoint.
 */
export function opponentIdOf(room: RoomResponse, me: string | undefined): string | null {
  if (room.initiatorId !== me) return room.initiatorId
  return room.participantId ?? room.opponentId ?? null
}

/** `me` a ouvert la salle : seul à pouvoir l'annuler et relancer l'invitation. */
export const canCancel = (room: RoomResponse, me: string | undefined) => room.initiatorId === me
