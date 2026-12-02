import { describe, expect, it } from 'vitest'
import { composeGameResult, onActiveGamesEvent, type ActiveGamesResponse } from '../domain/game-resources.js'
import type { GameResultResponse } from '../types.js'

const game = (gameId: string) =>
  ({ gameId, topicId: 't1', opponentId: 'u2', opponentType: 'HUMAN', createdAt: '2026-12-01T10:00:00Z' }) as const
const list: ActiveGamesResponse = { playerId: 'u1', games: [game('g1')], version: 1 }

describe('onActiveGamesEvent', () => {
  it('puts a started game first, once', () => {
    const started = {
      query: 'active-games',
      key: 'u1',
      version: 2,
      type: 'Started',
      payload: { game: game('g2') },
    } as const
    const next = onActiveGamesEvent(list, started)
    expect(next.games.map((entry) => entry.gameId)).toEqual(['g2', 'g1'])
    expect(onActiveGamesEvent(next, started)).toBe(next)
  })

  it('removes an ended game', () => {
    const ended = { query: 'active-games', key: 'u1', version: 2, type: 'Ended', payload: { gameId: 'g1' } } as const
    expect(onActiveGamesEvent(list, ended).games).toEqual([])
  })
})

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
  } satisfies GameResultResponse

  it('shows no opponent for a training game, and keeps the starting Elo while the reward is missing', () => {
    const view = composeGameResult(
      result,
      { reward: undefined, topic: undefined, opponent: undefined, opponentStatus: undefined },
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
      { reward: undefined, topic: undefined, opponent: null, opponentStatus: undefined },
      0,
    )
    expect(view.opponentDeleted).toBe(true)
  })
})
