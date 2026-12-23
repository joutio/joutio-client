import type { Translator } from '../../../core/i18n/translate.js'
import type { RoomPlace, RoomScreen, RoomState } from '../types.js'

/** La place du joueur dans le salon, `null` tant qu'il n'y est pas entré. */
export const placeOf = (state: RoomState, playerId: string): RoomPlace | null =>
  state.places.find((place) => place.playerId === playerId) ?? null

/** La place de l'autre joueur : l'invité nommé ou le joueur entré par le lien ; `null` tant que personne n'est venu. */
export const opponentPlaceOf = (state: RoomState, playerId: string): RoomPlace | null =>
  state.places.find((place) => place.playerId !== playerId) ?? null

/** Le joueur a ouvert le salon (il peut le fermer). */
export const isInitiator = (state: RoomState, playerId: string): boolean =>
  placeOf(state, playerId)?.role === 'INITIATOR'

/**
 * Précision sous l'étape « Les joueurs arrivent » : les deux joueurs là, le joueur qui se connecte face à un adversaire
 * déjà là, l'adversaire nommé attendu, ou un adversaire à venir (salon partagé). `opponentName` : son nom affiché.
 */
export function waitingDetail(state: RoomState, playerId: string, opponentName: string | null, t: Translator): string {
  const mine = placeOf(state, playerId)
  const opponent = opponentPlaceOf(state, playerId)
  if (opponent?.present) return mine?.present ? t('room.bothHere') : t('room.connecting')
  return opponent && opponentName ? t('room.waitingFor', { name: opponentName }) : t('room.waitingOpponent')
}

/** Pourquoi la préparation a échoué, pour le texte de l'écran ; `unknown` : le texte générique. */
export type RoomFailureKind = 'language' | 'topic' | 'timeout' | 'unknown'

export function roomFailureKind(reason: RoomState['failureReason']): RoomFailureKind {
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

/** La relance (« wizz ») de l'adversaire absent : possible maintenant, ou la fin de la cadence (epoch ms). */
export interface ReminderState {
  available: boolean
  /** Fin de la cadence du joueur ; `null` sans relance récente. */
  cooldownEndsAt: number | null
}

/**
 * Relancer l'adversaire ([parties](docs/api/parties.md#salles)) : salon de deux humains qui attend ses joueurs, le
 * joueur présent, l'autre absent ; au plus toutes les 10 s (`remindableAt` de sa place).
 */
export function reminderState(
  room: Pick<RoomScreen, 'origin'> & { state: RoomState },
  playerId: string,
  now: number,
): ReminderState {
  const unavailable: ReminderState = { available: false, cooldownEndsAt: null }
  if (room.origin === 'BOT' || room.state.status !== 'WAITING_PLAYERS') return unavailable
  const mine = placeOf(room.state, playerId)
  const opponent = opponentPlaceOf(room.state, playerId)
  if (!mine?.present || !opponent || opponent.present) return unavailable
  const cooldownEndsAt = mine.remindableAt ? Date.parse(mine.remindableAt) : null
  return cooldownEndsAt === null
    ? { available: true, cooldownEndsAt: null }
    : { available: cooldownEndsAt <= now, cooldownEndsAt }
}
