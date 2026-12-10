import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { ReminderState, RoomFailureKind } from '../types.js'

/** La salle telle que matchmaking la sert (`room`), versionnée. */
export type RoomResponse = QueryPayload<'room'>
/** Un joueur de la salle : rôle (`INITIATOR`, `INVITEE`, `GUEST` entré par le lien), présence, prochaine relance. */
export type RoomParticipantResponse = RoomResponse['participants'][number]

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
