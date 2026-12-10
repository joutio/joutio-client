import { useFollowedValues } from '../../../core/catalog/use-followed-values.js'
import { statusOf } from '../../../core/query/status.js'
import { queryOptions, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import type { HttpClient } from '../../../core/http.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { readCatalog } from '../../../core/catalog/read-catalog.js'
import type { RoomResponse } from '../domain/room-resource.js'
import { defisSections, incomingRematch, pendingInvitations, roomsWaitingForViewer } from '../domain/room-view.js'
import { matchmakingQuery, roomQuery } from '../query/catalog.js'
import { roomKeys } from '../query/keys.js'

const roomQueries = {
  /** Salles non terminales du joueur connecté, lues à l'ouverture ; chacune est ensuite suivie par `room`. */
  mine: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: roomKeys.mine(userId),
      queryFn: userId ? ({ signal }) => readCatalog(http, 'my-rooms', {}, signal) : skipToken,
      ...READ_ON_OPEN,
    }),
}

/**
 * Une salle (`room`), tenue à jour : invitation, présence, préparation, relances, issue. `null` tant que
 * matchmaking ne la connaît pas, ou après sa purge.
 */
export function useRoom(roomId: string | undefined) {
  return useJoutioQuery(roomQuery, roomId)
}

/** Un ticket d'appariement (`matchmaking`), tenu à jour ; `null` tant que matchmaking ne le connaît pas. */
export function useMatchmaking(ticketId: string | undefined) {
  return useJoutioQuery(matchmakingQuery, ticketId)
}

const roomKeyOf = (room: RoomResponse) => room.roomId

/**
 * Les salles non terminales du joueur : la liste lue à l'ouverture, puis chaque salle suivie par `room` ; une salle
 * terminée reste dans la liste avec son statut, les vues filtrent. `data` : `undefined` tant que la liste n'est pas lue.
 */
export function useMyRooms(userId: string | undefined) {
  const { http } = useJoutio()
  const list = useQuery(roomQueries.mine(http, userId))
  const rooms = useFollowedValues(roomQuery, list.data, roomKeyOf)
  const data = useMemo<RoomResponse[] | undefined>(() => rooms?.flatMap((room) => (room ? [room] : [])), [rooms])
  return { data, ...statusOf(list) }
}

/** Les sections de l'onglet Défis du joueur (`defisSections`). */
export function useDefis(userId: string | undefined) {
  const rooms = useMyRooms(userId)
  const data = useMemo(() => rooms.data && defisSections(rooms.data, userId), [rooms.data, userId])
  return { ...rooms, data }
}

/** Pastille de l'onglet Défis : défis reçus en attente, et salles où l'adversaire attend le joueur. */
export function useDefisBadge(userId: string | undefined) {
  const rooms = useMyRooms(userId)
  return {
    data: rooms.data && pendingInvitations(rooms.data, userId) + roomsWaitingForViewer(rooms.data, userId),
  }
}

/** Revanche reçue en attente de réponse, la plus récente. */
export function useIncomingRematch(userId: string | undefined) {
  const rooms = useMyRooms(userId)
  return { data: rooms.data && incomingRematch(rooms.data, userId) }
}
