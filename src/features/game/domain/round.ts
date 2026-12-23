import { ANSWERS_APPEAR_MS, ROUND_SECONDS } from './constants.js'
import type { DuelRound } from '../types.js'

/**
 * Position (0–100) sur la barre du chrono où le plus rapide des deux joueurs a répondu : repère « premier à
 * répondre ». `null` si personne n'a encore répondu (chaque réponse arrive dès qu'elle est donnée, choix adverse masqué).
 */
export function firstAnswerPct(round: DuelRound | null): number | null {
  if (!round) return null
  const times = [round.myAnswer, round.opponentAnswer].flatMap((answer) => (answer ? [answer.timeMs] : []))
  if (times.length === 0) return null
  const fastest = Math.min(...times)
  // Le temps compte depuis la révélation ; la barre ne part qu'après l'apparition des réponses.
  const pct = (1 - (fastest - ANSWERS_APPEAR_MS) / (ROUND_SECONDS * 1000)) * 100
  return Math.min(100, Math.max(0, pct))
}

/**
 * Échéance de réponse d'une manche (ms epoch) : `answerDeadlineAt` si le serveur l'a fixée, sinon sa projection
 * `revealAt + ANSWERS_APPEAR_MS + ROUND_SECONDS` (`GameAggregate`), pour que le décompte parte à l'heure même quand
 * l'état de la révélation tarde.
 */
export function answerDeadlineMs(round: DuelRound | null | undefined): number | null {
  if (!round) return null
  if (round.answerDeadlineAt) {
    const parsed = Date.parse(round.answerDeadlineAt)
    if (Number.isFinite(parsed)) return parsed
  }
  if (round.revealAt) {
    const revealAt = Date.parse(round.revealAt)
    if (Number.isFinite(revealAt)) return revealAt + ANSWERS_APPEAR_MS + ROUND_SECONDS * 1000
  }
  return null
}
