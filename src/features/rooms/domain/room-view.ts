import type { DefisSections } from '../types.js'
import { canCancel, type RoomResponse } from './room-resource.js'

/** Projections sur les salles du joueur `me`, partagées par les deux apps. */

/**
 * Salle où l'adversaire **attend `me`** (2026-11-16) : salle humaine en attente, adversaire présent, `me` absent. Sert
 * la pastille de l'onglet Défis.
 */
export function isWaitingForViewer(room: RoomResponse, me: string | undefined): boolean {
  if (room.vsBot || room.status !== 'WAITING_PLAYERS') return false
  const initiator = canCancel(room, me)
  const viewerPresent = initiator ? room.initiatorPresent : room.participantPresent
  const opponentPresent = initiator ? room.participantPresent : room.initiatorPresent
  return opponentPresent && !viewerPresent
}

/** Nombre de salles où l'adversaire attend `me` (`isWaitingForViewer`). */
export function roomsWaitingForViewer(rooms: readonly RoomResponse[] | undefined, me: string | undefined): number {
  return rooms?.filter((room) => isWaitingForViewer(room, me)).length ?? 0
}

/**
 * Sections de l'onglet Défis (`defis.md`) : défis reçus (triés par échéance), défis envoyés, et salles qui attendent
 * les joueurs (défis acceptés, salons partagés, appariements). Les salles du bot et celles déjà en préparation
 * n'apparaissent dans aucune.
 */
export function defisSections(rooms: readonly RoomResponse[] | undefined, me: string | undefined): DefisSections {
  const invitations = (rooms ?? []).filter((room) => room.status === 'INVITED')
  return {
    received: invitations
      .filter((room) => !canCancel(room, me))
      .sort((left, right) => Date.parse(left.expiresAt) - Date.parse(right.expiresAt)),
    sent: invitations.filter((room) => canCancel(room, me)),
    waiting: (rooms ?? []).filter((room) => room.status === 'WAITING_PLAYERS' && !room.vsBot),
  }
}

/** Nombre de défis reçus en attente de réponse (pastille de l'onglet Défis, avec `roomsWaitingForViewer`). */
export const pendingInvitations = (rooms: readonly RoomResponse[] | undefined, me: string | undefined) =>
  rooms?.filter((room) => room.status === 'INVITED' && !canCancel(room, me)).length ?? 0

/** Revanche reçue en attente de réponse (fenêtre de 10 s sur l'écran de résultat), la plus récente. */
export function incomingRematch(
  rooms: readonly RoomResponse[] | undefined,
  me: string | undefined,
): RoomResponse | undefined {
  return rooms?.filter((room) => room.status === 'INVITED' && room.origin === 'REMATCH' && !canCancel(room, me)).at(-1)
}
