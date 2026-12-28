import type { DuelState, RoomState } from '../types.js'

/** Pourquoi un duel lancé sans montrer le salon n'aura pas lieu. */
export type DuelAbort = 'ABSENT' | 'CANCELLED' | 'UNAVAILABLE' | 'FAILED'

/**
 * La raison à dire au joueur. La partie créée puis annulée le dit elle-même : faute de préparation, le joueur prêt apprend
 * que l'autre a manqué (`ABSENT`), l'autre que la partie est annulée. Sans partie, elle se lit sur le salon : adversaire
 * absent (salon expiré), partie annulée, sujet indisponible, ou préparation en échec (salon refusé ou illisible compris,
 * où l'état n'est pas terminal).
 */
export function duelAbortOf(
  state: Pick<RoomState, 'status' | 'failureReason'> | undefined,
  game?: Pick<DuelState, 'status' | 'cancelReason' | 'ready'>,
): DuelAbort {
  if (game?.status === 'CANCELED') return game.cancelReason === 'PLAYERS_NOT_READY' && game.ready ? 'ABSENT' : 'CANCELLED'
  if (state?.status === 'EXPIRED') return 'ABSENT'
  if (state?.status === 'CANCELLED') return 'CANCELLED'
  const reason = state?.failureReason
  return reason === 'TOPIC_UNAVAILABLE' || reason === 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE' ? 'UNAVAILABLE' : 'FAILED'
}
