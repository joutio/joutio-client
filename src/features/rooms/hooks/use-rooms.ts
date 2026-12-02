import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { RoomResponse } from '../domain/room-resource.js'
import { defisSections, incomingRematch, pendingInvitations, roomsWaitingForViewer } from '../domain/room-view.js'
import { roomQuery, roomsByPlayerQuery } from '../query/catalog.js'

/** Une salle (`room`), tenue par ses événements ; `null` si elle n'existe pas. */
export function useRoom(roomId: string | undefined) {
  return useJoutioQuery(roomQuery, roomId)
}

/**
 * Les salles non terminales du joueur : la liste `rooms-by-player` (entrées, sorties), et chaque salle tenue par son
 * propre flux `room`, partie de l'état de la liste sans relecture. `data` : `undefined` tant que la liste n'est pas lue.
 */
export function useMyRooms(userId: string | undefined) {
  const list = useJoutioQuery(roomsByPlayerQuery, userId)
  const snapshots = list.data?.rooms
  const ids = useMemo(() => snapshots?.map((room) => room.roomId) ?? [], [snapshots])
  const initial = (roomId: string) => {
    const room = snapshots?.find((entry) => entry.roomId === roomId)
    return room && { query: roomQuery.name, key: roomId, version: room.version, payload: room }
  }
  const items = useJoutioQueries(roomQuery, ids, { initial })
  const data = useMemo<RoomResponse[] | undefined>(
    () =>
      snapshots === undefined
        ? undefined
        : items.flatMap(({ key, data: room }) => {
            const current = room === undefined ? snapshots.find((entry) => entry.roomId === key) : room
            return current ? [current] : []
          }),
    [snapshots, items],
  )
  return { data, isPending: list.isPending, isError: list.isError, isFetching: list.isFetching, refetch: list.refetch }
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
