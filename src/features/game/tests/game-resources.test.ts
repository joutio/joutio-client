import { describe, expect, it } from 'vitest'
import { composeGameResult } from '../domain/game-resources.js'
import type { GameResult } from '../types.js'

describe('composeGameResult', () => {
  const result = {
    gameId: 'g1',
    topicId: 't1',
    playerId: 'u1',
    opponentId: 'system',
    status: 'FINISHED',
    myScore: 80,
    opponentScore: 60,
    winnerId: 'u1',
    botGame: true,
    botDifficulty: 'EASY',
    basePoints: 70,
    speedBonus: 10,
    correctAnswers: 5,
    fastAnswers: 2,
    answeredRounds: 7,
    totalRounds: 7,
    rating: 640,
    opponentRating: 800,
    rounds: [],
  } satisfies GameResult

  it('shows no opponent for a training game, and keeps the starting Elo while the reward is missing', () => {
    const view = composeGameResult(
      result,
      {
        reward: undefined,
        opponentReward: undefined,
        duel: undefined,
        topicProgress: undefined,
        topic: undefined,
        opponent: undefined,
        opponentStatus: undefined,
      },
      0,
    )
    expect(view.opponent).toBeNull()
    expect(view.opponentDeleted).toBe(false)
    expect(view.reward).toBeNull()
    expect(view.progression.rating).toBe(640)
    expect(view.topic).toMatchObject({ topicId: 't1', names: {} })
  })

  it('flags a deleted opponent of a human duel', () => {
    const view = composeGameResult(
      { ...result, botGame: false, botDifficulty: null, opponentId: 'u2' },
      {
        reward: undefined,
        opponentReward: undefined,
        duel: undefined,
        topicProgress: undefined,
        topic: undefined,
        opponent: null,
        opponentStatus: undefined,
      },
      0,
    )
    expect(view.opponentDeleted).toBe(true)
  })
})
