import { describe, expect, it } from 'vitest'
import { ANSWERS_APPEAR_MS, ROUND_SECONDS } from '../domain/constants.js'
import { answerDeadlineMs, firstAnswerPct } from '../domain/round.js'
import { round } from './duel-fixture.js'

const answer = (timeMs: number) => ({ choice: 'A' as const, correct: true, points: 10, timeMs })

describe('firstAnswerPct', () => {
  it('place le plus rapide des deux joueurs sur la barre du chrono', () => {
    const closed = {
      ...round(0),
      myAnswer: answer(ANSWERS_APPEAR_MS + 5_000),
      opponentAnswer: answer(ANSWERS_APPEAR_MS + 2_000),
    }
    expect(firstAnswerPct(closed)).toBeCloseTo(80)
  })

  it("rien tant que personne n'a répondu", () => {
    expect(firstAnswerPct(round(0))).toBeNull()
  })
})

describe('answerDeadlineMs', () => {
  it("prend l'échéance du serveur", () => {
    expect(answerDeadlineMs({ ...round(0), answerDeadlineAt: '2026-11-11T10:00:15.000Z' })).toBe(
      Date.parse('2026-11-11T10:00:15.000Z'),
    )
  })

  it('la projette depuis la révélation quand elle manque', () => {
    const revealAt = Date.parse('2026-11-11T10:00:02.000Z')
    expect(answerDeadlineMs({ ...round(0), revealAt: new Date(revealAt).toISOString() })).toBe(
      revealAt + ANSWERS_APPEAR_MS + ROUND_SECONDS * 1000,
    )
  })
})
