import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { ReminderState, RoomFailureKind } from '../types.js'

/** La salle telle que matchmaking la sert (`room`), versionnée par la séquence de son dernier événement. */
export type RoomResponse = QueryPayload<'room'>
/** Un événement de la salle (`type` : le nom de l'événement du domaine), poussé après la valeur. */
export type RoomEvent = QueryEventOf<'room'>
/** Un joueur de la salle : rôle (`INITIATOR`, `INVITEE`, `GUEST` entré par le lien), présence, prochaine relance. */
export type RoomParticipantResponse = RoomResponse['participants'][number]

/**
 * La salle après `event` : la même application que `Room.apply` côté serveur. La création n'arrive jamais après la
 * valeur (une salle inconnue est relue), elle la laisse donc intacte. La purge ne suit qu'un état terminal : l'écran
 * garde cet état plutôt que de perdre la salle.
 */
export function onRoomEvent(room: RoomResponse, event: RoomEvent): RoomResponse {
  switch (event.type) {
    case 'RoomCreatedEvent':
    case 'RoomPurgedEvent':
      return room
    case 'RoomTopicAvailableEvent':
      return { ...room, updatedAt: event.payload.checkedAt }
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
      if (stage === 'INVITATION') {
        return { ...room, remindableAt, updatedAt: remindedAt }
      }
      const reminded = withParticipant(room, playerId, (participant) => ({ ...participant, remindableAt }))
      return { ...reminded, updatedAt: remindedAt }
    }
    case 'RoomEnteredEvent': {
      const { playerId, enteredAt } = event.payload
      const known = room.participants.some((participant) => participant.playerId === playerId)
      const guest: RoomParticipantResponse = { playerId, role: 'GUEST', present: false, remindableAt: null }
      const joined = known ? room : { ...room, participants: [...room.participants, guest] }
      const entered = withParticipant(joined, playerId, (participant) => ({ ...participant, present: true }))
      return { ...entered, updatedAt: enteredAt }
    }
    case 'RoomLeftEvent': {
      const { playerId, leftAt } = event.payload
      const left = withParticipant(room, playerId, (participant) => ({ ...participant, present: false }))
      return { ...left, updatedAt: leftAt }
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

function withParticipant(
  room: RoomResponse,
  playerId: string,
  change: (participant: RoomParticipantResponse) => RoomParticipantResponse,
): RoomResponse {
  const participants = room.participants.map((participant) =>
    participant.playerId === playerId ? change(participant) : participant,
  )
  return { ...room, participants }
}

/** L'initiateur de la salle : celui qui l'a ouverte. */
export function initiatorOf(room: RoomResponse): RoomParticipantResponse | null {
  return room.participants.find((participant) => participant.role === 'INITIATOR') ?? null
}

/** Le second joueur : l'invité nommé, sinon le joueur entré par le lien ; `null` tant que personne n'est venu. */
export function secondOf(room: RoomResponse): RoomParticipantResponse | null {
  return room.participants.find((participant) => participant.role !== 'INITIATOR') ?? null
}

/** Le joueur `playerId` dans la salle ; `null` s'il n'y est pas. */
export function participantIn(room: RoomResponse, playerId: string | null | undefined): RoomParticipantResponse | null {
  return room.participants.find((participant) => participant.playerId === playerId) ?? null
}

/** Salle d'entraînement : le second joueur est le bot. */
export const isBotRoom = (room: RoomResponse): boolean => room.origin === 'BOT'

/**
 * L'autre joueur de la salle, vu par `me` : l'invité nommé ou le participant pour l'initiateur, l'initiateur pour les
 * autres. `null` pour un salon partagé que personne n'a encore rejoint.
 */
export function opponentIdOf(room: RoomResponse, me: string | undefined): string | null {
  const initiator = initiatorOf(room)
  if (initiator?.playerId !== me) return initiator?.playerId ?? null
  return secondOf(room)?.playerId ?? null
}

/** `me` a ouvert la salle : seul à pouvoir l'annuler et relancer l'invitation. */
export const canCancel = (room: RoomResponse, me: string | undefined) => initiatorOf(room)?.playerId === me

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
  if (!viewerId || isBotRoom(room) || room.status !== 'WAITING_PLAYERS') return unavailable

  const viewer = participantIn(room, viewerId)
  const opponent = room.participants.find((participant) => participant.playerId !== viewerId)
  if (!viewer || !opponent) return unavailable
  if (!viewer.present || opponent.present) return unavailable

  const cooldownEndsAt = viewer.remindableAt ? Date.parse(viewer.remindableAt) : null
  if (cooldownEndsAt === null || Number.isNaN(cooldownEndsAt)) return { available: true, cooldownEndsAt: null }
  return { available: cooldownEndsAt <= nowMs, cooldownEndsAt }
}
