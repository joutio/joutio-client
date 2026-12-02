import { useJoutioCommand, useJoutioCommands, optimistic } from '../../../core/catalog/use-joutio-command.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { RoomResponse } from '../domain/room-resource.js'
import { afterInvitationReminder } from '../domain/reminder.js'
import {
  acceptRoomInvitation,
  cancelMatchmakingCommand,
  cancelRoomCommand,
  createBotRoomCommand,
  createChallengeCommand,
  createRoomCommand,
  declineRoomInvitation,
  enterMatchmakingCommand,
  remindRoomCommand,
  roomQuery,
  roomsByPlayerQuery,
} from '../query/catalog.js'

/** Défie un joueur (revanche avec `gameId`) : l'`id` du résultat est la salle, connue tout de suite. */
export function useCreateChallenge() {
  return useJoutioCommand(createChallengeCommand)
}

/** Ouvre un salon partagé par lien : l'`id` du résultat est la salle. */
export function useCreateRoom() {
  return useJoutioCommand(createRoomCommand)
}

/** Ouvre une salle d'entraînement contre le bot : l'`id` du résultat est la salle. */
export function useCreateBotRoom() {
  return useJoutioCommand(createBotRoomCommand)
}

/** Sort une salle de la liste du joueur, le temps de la commande. */
const leaveList = (userId: string | undefined, roomId: string) =>
  userId
    ? [
        optimistic(roomsByPlayerQuery, userId, (list) => ({
          ...list,
          rooms: list.rooms.filter((room) => room.roomId !== roomId),
        })),
      ]
    : []

const withStatus = (status: RoomResponse['status'], from: RoomResponse['status']) => (room: RoomResponse) =>
  room.status === from ? { ...room, status } : room

/** Accepte un défi reçu : la salle passe tout de suite en attente ; l'app ouvre alors la salle (même `roomId`). */
export function useAcceptInvitation() {
  return useJoutioCommand(acceptRoomInvitation, {
    optimistic: ({ roomId }) => [optimistic(roomQuery, roomId, withStatus('WAITING_PLAYERS', 'INVITED'))],
  })
}

/** Refuse un lot de défis reçus (Refuser, Tout refuser) : ils quittent la liste du joueur tout de suite. */
export function useDeclineInvitations(userId: string | undefined) {
  return useJoutioCommands(declineRoomInvitation, (roomId) => ({ roomId }), {
    optimistic: ({ roomId }) => [
      optimistic(roomQuery, roomId, withStatus('DECLINED', 'INVITED')),
      ...leaveList(userId, roomId),
    ],
  })
}

/** Annule un lot de salles du joueur (défis envoyés, salons) : elles quittent sa liste tout de suite. */
export function useCancelRooms(userId: string | undefined) {
  return useJoutioCommands(cancelRoomCommand, (roomId) => ({ roomId }), {
    optimistic: ({ roomId }) => [
      optimistic(roomQuery, roomId, (room) => ({ ...room, status: 'CANCELLED' as const })),
      ...leaveList(userId, roomId),
    ],
  })
}

/**
 * Relance une salle : un défi envoyé est renvoyé à l'invité (la relance suivante est repoussée de 10 min sur place),
 * un adversaire absent est appelé (la cadence se lit sur le flux de la salle).
 */
export function useRemindRoom() {
  const { clock } = useJoutio()
  return useJoutioCommand(remindRoomCommand, {
    optimistic: ({ roomId }) => [
      optimistic(roomQuery, roomId, (room) =>
        room.status === 'INVITED' ? afterInvitationReminder(room, clock()) : room,
      ),
    ],
  })
}

/** Entre dans la recherche publique d'un adversaire (`{ topicId }`) : l'`id` du résultat est le ticket, suivi ensuite par `useMatchmakingStream`. */
export function useEnqueueMatchmaking() {
  return useJoutioCommand(enterMatchmakingCommand)
}

/** Annule la recherche en cours (`{ ticketId }`, bouton « Annuler »). */
export function useCancelMatchmaking() {
  return useJoutioCommand(cancelMatchmakingCommand)
}
