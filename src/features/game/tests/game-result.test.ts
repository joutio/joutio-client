import { describe, expect, it } from 'vitest'
import { gameResultOf, playerGameOf } from '../domain/game-result.js'
import { createdGame, round } from './game-fixture.js'

const closed = { status: 'CLOSED' as const }

describe('gameResultOf', () => {
  const game = createdGame({
    status: 'FINISHED',
    player1Score: 55,
    player2Score: 12,
    winnerId: 'u1',
    rounds: [
      { ...round(0), ...closed, player1Choice: 'B', player1Points: 18, player1TimeMs: 1500, player2Choice: 'A' },
      { ...round(1), ...closed, player1Choice: 'B', player1Points: 12, player1TimeMs: 4000 },
      { ...round(2), ...closed, player1Choice: 'C', player2Choice: 'B', player2Points: 12, player2TimeMs: 5000 },
      round(3),
      round(4),
      round(5),
      { ...round(6), ...closed, player1Choice: 'B', player1Points: 25, player1TimeMs: 6000 },
    ],
  })

  it('splits the reader points into base and speed, and counts fast answers', () => {
    const result = gameResultOf(game, 'u1')
    expect(result).toMatchObject({
      playerId: 'u1',
      opponentId: 'u2',
      myScore: 55,
      opponentScore: 12,
      basePoints: 40,
      speedBonus: 15,
      correctAnswers: 3,
      fastAnswers: 1,
      answeredRounds: 4,
      totalRounds: 7,
      rating: 1000,
      opponentRating: 1100,
      botGame: false,
    })
  })

  it('keeps the closed rounds only, oriented to the reader', () => {
    const result = gameResultOf(game, 'u2')
    expect(result.rounds.map((entry) => entry.round)).toEqual(['ROUND_1', 'ROUND_2', 'ROUND_3', 'ROUND_7'])
    expect(result.rounds[2]).toMatchObject({
      myAnswer: { choice: 'B', correct: true, points: 12, timeMs: 5000 },
      opponentAnswer: { choice: 'C', correct: false, points: 0, timeMs: 0 },
    })
    expect(result.rounds[3]?.bonus).toBe(true)
    expect(result.myScore).toBe(12)
  })
})

describe('playerGameOf', () => {
  it('orients a finished game to the reader', () => {
    const game = createdGame({ status: 'FINISHED', winnerId: 'u1', player1Score: 70, player2Score: 50, endedAt: 'end' })
    expect(playerGameOf(game, 'u2')).toEqual({
      gameId: 'g1',
      topicId: 't1',
      opponentId: 'u1',
      opponentType: 'HUMAN',
      outcome: 'LOSS',
      myScore: 50,
      opponentScore: 70,
      playedAt: 'end',
    })
  })

  it('tells a draw, a cancelled and an ongoing game, played at creation until it ends', () => {
    expect(playerGameOf(createdGame({ status: 'FINISHED' }), 'u1').outcome).toBe('DRAW')
    expect(playerGameOf(createdGame({ status: 'CANCELED' }), 'u1').outcome).toBe('CANCELLED')
    expect(playerGameOf(createdGame(), 'u1')).toMatchObject({
      outcome: 'IN_PROGRESS',
      playedAt: '2026-12-01T10:00:00Z',
    })
  })
})
