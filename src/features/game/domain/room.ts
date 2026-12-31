import type { RoomPlace, RoomScreen, RoomState } from '../types.js'

/** La place du joueur dans le salon, `null` tant qu'il n'y est pas entré. */
export const placeOf = (state: RoomState, playerId: string): RoomPlace | null =>
  state.places.find((place) => place.playerId === playerId) ?? null

/** La place de l'autre joueur : l'invité nommé ou le joueur entré par le lien ; `null` tant que personne n'est venu. */
export const opponentPlaceOf = (state: RoomState, playerId: string): RoomPlace | null =>
  state.places.find((place) => place.playerId !== playerId) ?? null

/**
 * L'heure annoncée de la partie (epoch ms), les deux joueurs là. `null` tant qu'il en manque un, et pour un salon de bot ou
 * d'appariement : la partie y part aussitôt, sans temps pour annuler.
 */
export const roomStartOf = ({ origin, state }: Pick<RoomScreen, 'origin' | 'state'>): number | null =>
  state.status !== 'WAITING_PLAYERS' || state.startsAt === null || origin === 'BOT' || origin === 'MATCHMAKING'
    ? null
    : Date.parse(state.startsAt)

/** Pourquoi la préparation a échoué, pour le texte de l'écran ; `unknown` : le texte générique. */
export type RoomFailureKind = 'language' | 'topic' | 'unknown'

export function roomFailureKind(reason: RoomState['failureReason']): RoomFailureKind {
  switch (reason) {
    case 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE':
      return 'language'
    case 'TOPIC_UNAVAILABLE':
      return 'topic'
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
