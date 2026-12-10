import { describe, expect, it } from 'vitest'
import { gameResultOf, playerGameOf } from '../domain/game-result.js'
import { answer, createdGame, players, round } from './game-fixture.js'

const closed = { status: 'CLOSED' as const }

describe('gameResultOf', () => {
  const game = createdGame({
    status: 'FINISHED',
    participants: players(55, 12),
    winnerId: 'u1',
    rounds: [
      { ...round(0), ...closed, answers: [answer('PLAYER_1', 'B', 18, 1500), answer('PLAYER_2', 'A')] },
      { ...round(1), ...closed, answers: [answer('PLAYER_1', 'B', 12, 4000)] },
      { ...round(2), ...closed, answers: [answer('PLAYER_1', 'C'), answer('PLAYER_2', 'B', 12, 5000)] },
      round(3),
      round(4),
      round(5),
      { ...round(6), ...closed, answers: [answer('PLAYER_1', 'B', 25, 6000)] },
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
    expect(result.rounds[0]).toMatchObject({ questionText: 'Question 1', answers: { B: 'b' }, imageAlt: null })
    expect(result.rounds[3]?.bonus).toBe(true)
    expect(result.myScore).toBe(12)
  })
})

describe('playerGameOf', () => {
  it('orients a finished game to the reader', () => {
    const game = createdGame({
      status: 'FINISHED',
      winnerId: 'u1',
      participants: players(70, 50),
      endedAt: 'end',
    })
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
