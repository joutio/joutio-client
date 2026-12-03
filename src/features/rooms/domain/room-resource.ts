import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { ReminderState, RoomFailureKind } from '../types.js'

/** La salle telle que matchmaking la sert (`room`), versionnée par la séquence de son dernier événement. */
export type RoomResponse = QueryPayload<'room'>
/** Un événement de la salle (`type` : le nom de l'événement du domaine), poussé après la valeur. */
export type RoomEvent = QueryEventOf<'room'>

/**
 * La salle après `event` : la même application que `Room.apply` côté serveur. La création n'arrive jamais après la
 * valeur (une salle inconnue est relue), elle la laisse donc intacte. La purge ne suit qu'un état terminal : l'écran
 * garde cet état plutôt que de perdre la salle.
 */
export function onRoomEvent(room: RoomResponse, event: RoomEvent): RoomResponse {
  switch (event.type) {
    case 'RoomCreatedEvent':
    case 'RoomTopicAvailabilityConfirmedEvent':
    case 'RoomPurgedEvent':
      return room
    case 'RoomAcceptedEvent':
      return {
        ...room,
        status: 'WAITING_PLAYERS',
        expiresAt: event.payload.expiresAt,
        remindableAt: null,
        updatedAt: event.payload.acceptedAt,
      }
    case 'RoomDeclinedEvent':
      return { ...room, status: 'DECLINED', updatedAt: event.payload.declinedAt }
    case 'RoomRemindedEvent': {
      const { stage, playerId, remindableAt, remindedAt } = event.payload
      return stage === 'INVITATION'
        ? { ...room, remindableAt: remindableAt ?? null, updatedAt: remindedAt }
        : { ...room, presenceRemindedBy: playerId, presenceRemindableAt: remindableAt ?? null, updatedAt: remindedAt }
    }
    case 'RoomEnteredEvent': {
      const { playerId, enteredAt } = event.payload
      const isInitiator = playerId === room.initiatorId
      const participantId = !isInitiator && room.participantId == null ? playerId : (room.participantId ?? null)
      return {
        ...room,
        participantId,
        initiatorPresent: room.initiatorPresent || isInitiator,
        participantPresent: room.participantPresent || (!isInitiator && playerId === participantId),
        updatedAt: enteredAt,
      }
    }
    case 'RoomLeftEvent': {
      const { playerId, leftAt } = event.payload
      return {
        ...room,
        initiatorPresent: room.initiatorPresent && playerId !== room.initiatorId,
        participantPresent: room.participantPresent && playerId !== room.participantId,
        updatedAt: leftAt,
      }
    }
    case 'RoomAllPlayersPresentEvent':
      return { ...room, status: 'FETCHING_PLAYERS', updatedAt: event.payload.presentAt }
    case 'RoomPlayersLoadedEvent':
      return { ...room, status: 'FETCHING_PLAYED_QUESTIONS', updatedAt: event.payload.loadedAt }
    case 'RoomPlayedQuestionsLoadedEvent':
      return { ...room, status: 'FETCHING_QUESTIONS', updatedAt: event.payload.loadedAt }
    case 'RoomQuestionsLoadedEvent':
      return { ...room, status: 'CREATING_GAME', updatedAt: event.payload.loadedAt }
    case 'RoomGameCreatedEvent':
      return { ...room, status: 'GAME_CREATED', gameId: event.payload.gameId, updatedAt: event.payload.gameCreatedAt }
    case 'RoomCompletedEvent':
      return { ...room, status: 'COMPLETED', gameId: event.payload.gameId, updatedAt: event.payload.completedAt }
    case 'RoomCancelledEvent':
      return { ...room, status: 'CANCELLED', updatedAt: event.payload.cancelledAt }
    case 'RoomExpiredEvent':
      return { ...room, status: 'EXPIRED', updatedAt: event.payload.expiredAt }
    case 'RoomFailedEvent':
      return { ...room, status: 'FAILED', failureReason: event.payload.reason, updatedAt: event.payload.failedAt }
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

/** Catégorie d'échec à partir du motif serveur (`null`/inconnu → `unknown`). */
export function roomFailureKind(reason: string | null | undefined): RoomFailureKind {
  switch (reason) {
    case 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE':
      return 'language'
    case 'TOPIC_UNAVAILABLE':
      return 'topic'
    case 'PLAYED_QUESTIONS_TIMEOUT':
    case 'QUESTION_DRAW_TIMEOUT':
    case 'GAME_CREATION_TIMEOUT':
      return 'timeout'
    default:
      return 'unknown'
  }
}

/**
 * Appel de l'adversaire absent possible ? Salle nominative en attente, viewer présent, adversaire humain absent,
 * cadence du viewer écoulée. Le serveur reste l'arbitre : ce calcul pilote le bouton.
 */
export function reminderState(room: RoomResponse, viewerId: string | null, nowMs: number): ReminderState {
  const unavailable: ReminderState = { available: false, cooldownEndsAt: null }
  if (!viewerId || room.vsBot || room.opponentId == null) return unavailable
  if (room.status !== 'WAITING_PLAYERS') return unavailable

  const viewerIsInitiator = room.initiatorId === viewerId
  if (!viewerIsInitiator && room.participantId !== viewerId) return unavailable
  const viewerPresent = viewerIsInitiator ? room.initiatorPresent : room.participantPresent
  const opponentPresent = viewerIsInitiator ? room.participantPresent : room.initiatorPresent
  if (!viewerPresent || opponentPresent) return unavailable

  const cooldownEndsAt =
    room.presenceRemindedBy === viewerId && room.presenceRemindableAt ? Date.parse(room.presenceRemindableAt) : null
  if (cooldownEndsAt === null || Number.isNaN(cooldownEndsAt)) return { available: true, cooldownEndsAt: null }
  return { available: cooldownEndsAt <= nowMs, cooldownEndsAt }
}
