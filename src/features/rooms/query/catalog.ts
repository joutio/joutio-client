import { catalogCommand, catalogQuery, catalogCreation } from '../../../core/catalog/catalog.js'

/** Les ressources et commandes des salles au catalogue du BFF (ADR 0002). */

export const roomQuery = catalogQuery('room')
export const matchmakingQuery = catalogQuery('matchmaking')

export const acceptRoomInvitation = catalogCommand('accept-room-invitation')
export const declineRoomInvitation = catalogCommand('decline-room-invitation')
export const cancelRoomCommand = catalogCommand('cancel-room')
export const remindRoomCommand = catalogCommand('remind-room')

export const createChallengeCommand = catalogCreation('create-challenge')
export const createRoomCommand = catalogCreation('create-room')
export const createBotRoomCommand = catalogCreation('create-bot-room')
export const enterMatchmakingCommand = catalogCreation('enter-matchmaking')
export const cancelMatchmakingCommand = catalogCommand('cancel-matchmaking')
