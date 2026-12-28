import type { RoomState } from '../types.js'

/** Pourquoi un duel lancé sans montrer le salon n'aura pas lieu. */
export type DuelAbort = 'ABSENT' | 'CANCELLED' | 'UNAVAILABLE' | 'FAILED'

/**
 * La raison à dire au joueur, lue sur le salon : adversaire absent (salon expiré), partie annulée, sujet indisponible,
 * ou préparation en échec (salon refusé ou illisible compris, où l'état n'est pas terminal).
 */
export function duelAbortOf(state: Pick<RoomState, 'status' | 'failureReason'> | undefined): DuelAbort {
  if (state?.status === 'EXPIRED') return 'ABSENT'
  if (state?.status === 'CANCELLED') return 'CANCELLED'
  const reason = state?.failureReason
  return reason === 'TOPIC_UNAVAILABLE' || reason === 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE' ? 'UNAVAILABLE' : 'FAILED'
}
