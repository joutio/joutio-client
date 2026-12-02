// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QUERY_NOT_FOUND } from '../../../core/catalog/use-joutio-query.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { GameRewardResponse } from '../domain/game-resources.js'
import { useActiveGames, useGameResult } from '../hooks/use-game.js'
import type { GameResultResponse } from '../types.js'

const result: GameResultResponse = {
  gameId: 'g1',
  topicId: 't1',
  playerId: 'u1',
  opponentId: 'u2',
  status: 'FINISHED',
  myScore: 120,
  opponentScore: 90,
  winnerId: 'u1',
  botGame: false,
  botDifficulty: null,
  basePoints: 100,
  speedBonus: 20,
  correctAnswers: 6,
  fastAnswers: 3,
  answeredRounds: 7,
  totalRounds: 7,
  rating: 800,
  opponentRating: 900,
  rounds: [],
}
const reward: GameRewardResponse = {
  gameId: 'g1',
  userId: 'u1',
  xp: 150,
  victoryBonus: 30,
  rating: 818,
  eloDelta: 18,
  rated: true,
  opponentRating: null,
  opponentEloDelta: 0,
  opponentRated: false,
  topicXp: 600,
  peakRating: 818,
  ratedGames: 4,
  badges: [],
  version: 1,
}
const value = (query: string, key: string, payload: unknown, version = 1) => ({ query, key, version, payload })
const notFound = () => {
  throw { type: QUERY_NOT_FOUND, statusCode: 404 }
}

describe('useGameResult', () => {
  it('composes the frozen result with its reward, pushed once profile has computed it', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({
      get: (path) => {
        if (path === '/api/games/g1/result') return result
        if (path.startsWith('/api/queries/game-reward/')) return notFound()
        if (path.startsWith('/api/queries/topic/'))
          return value('topic', 't1', { topicId: 't1', names: { fr: 'Histoire' } })
        return notFound()
      },
    })
    const { result: hook } = renderWithJoutio(() => useGameResult('g1'), { http, realtime: realtime.transport })

    await waitFor(() => expect(hook.current.data?.topic.names).toEqual({ fr: 'Histoire' }))
    expect(hook.current.data).toMatchObject({ myScore: 120, reward: null, progression: { rating: 800 } })

    act(() => realtime.push('/topic/queries/game-reward/u1:g1', value('game-reward', 'u1:g1', reward)))
    await waitFor(() => expect(hook.current.data?.reward).toEqual({ xp: 150, victoryBonus: 30 }))
    expect(hook.current.data).toMatchObject({
      progression: { rating: 818, peakRating: 818, ratedGames: 4 },
      topicMastery: { xp: 600, xpGained: 150, tier: 'BRONZE' },
      eloDelta: 18,
    })
    expect(http.get.mock.calls.filter(([path]) => path === '/api/games/g1/result')).toHaveLength(1)
  })
})

describe('useActiveGames', () => {
  it('drops an ended game from the banner without reading again', async () => {
    const realtime = fakeRealtime()
    const list = {
      playerId: 'u1',
      games: [
        { gameId: 'g1', topicId: 't1', opponentId: 'bot', opponentType: 'BOT', createdAt: '2026-12-01T10:00:00Z' },
        { gameId: 'g2', topicId: 't1', opponentId: 'u2', opponentType: 'HUMAN', createdAt: '2026-12-01T09:00:00Z' },
      ],
      version: 3,
    }
    const http = fakeHttp({
      get: (path) => (path === '/api/queries/active-games/u1' ? value('active-games', 'u1', list, 3) : notFound()),
    })
    const { result: hook } = renderWithJoutio(() => useActiveGames('u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g1', 'g2']))
    expect(hook.current.data?.[0]?.opponent).toBeNull()

    act(() =>
      realtime.push('/topic/queries/active-games/u1', {
        query: 'active-games',
        key: 'u1',
        version: 4,
        type: 'Ended',
        payload: { gameId: 'g1' },
      }),
    )
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g2']))
    expect(http.get.mock.calls.filter(([path]) => path === '/api/queries/active-games/u1')).toHaveLength(1)
  })
})
