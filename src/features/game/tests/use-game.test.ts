// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QUERY_NOT_FOUND } from '../../../core/catalog/use-joutio-query.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { DuelProgressResponse } from '../../profile/domain/progression-resource.js'
import type { TopicProgressResponse } from '../../topics/domain/topic-resource.js'
import type { GameRewardResponse } from '../domain/game-resources.js'
import { useActiveGames, useGame, useGameResult } from '../hooks/use-game.js'
import { createdGame, participant, players } from './game-fixture.js'

const finished = createdGame({
  status: 'FINISHED',
  participants: players(120, 90),
  winnerId: 'u1',
  version: 30,
})
const reward: GameRewardResponse = {
  gameId: 'g1',
  playerId: 'u1',
  xp: 150,
  victoryBonus: 30,
  rating: 818,
  ratingChange: 18,
  rated: true,
  badges: [],
  version: 1,
}
const duel: DuelProgressResponse = {
  playerId: 'u1',
  rating: 818,
  peakRating: 830,
  ratedGames: 4,
  wins: 3,
  draws: 0,
  losses: 1,
  winStreak: { current: 1, best: 2 },
  bestScore: 140,
  version: 4,
}
const topicProgress: TopicProgressResponse = { playerId: 'u1', topicId: 't1', xp: 600, games: 5, version: 5 }
const value = (query: string, key: string, payload: unknown, version = 1) => ({ query, key, version, payload })
const notFound = () => {
  throw { type: QUERY_NOT_FOUND, statusCode: 404 }
}

describe('useGameResult', () => {
  it('composes the game, seen by the reader, with its progress and its reward, pushed once progression has computed it', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({
      get: (path) => {
        if (path === '/api/queries/game/g1') return value('game', 'g1', finished, 30)
        if (path.startsWith('/api/queries/game-reward/')) return notFound()
        if (path === '/api/queries/duel-progress/u1') return value('duel-progress', 'u1', duel, 4)
        if (path === '/api/queries/topic-progress/u1%3At1') return value('topic-progress', 'u1:t1', topicProgress, 5)
        if (path.startsWith('/api/queries/topic/'))
          return value('topic', 't1', { topicId: 't1', names: { fr: 'Histoire' } })
        return notFound()
      },
    })
    const { result: hook } = renderWithJoutio(() => useGameResult('g1', 'u1'), { http, realtime: realtime.transport })

    await waitFor(() => expect(hook.current.data?.topic.names).toEqual({ fr: 'Histoire' }))
    await waitFor(() => expect(hook.current.data?.topicMastery.xp).toBe(600))
    expect(hook.current.data).toMatchObject({ myScore: 120, reward: null, progression: { rating: 1000 } })

    act(() => realtime.push('/topic/queries/game-reward/u1:g1', value('game-reward', 'u1:g1', reward)))
    await waitFor(() => expect(hook.current.data?.reward).toEqual({ xp: 150, victoryBonus: 30 }))
    expect(hook.current.data).toMatchObject({
      progression: { rating: 818, peakRating: 830, ratedGames: 4 },
      topicMastery: { xp: 600, xpGained: 150, tier: 'BRONZE' },
      eloDelta: 18,
    })
    expect(http.get.mock.calls.filter(([path]) => path === '/api/queries/game/g1')).toHaveLength(1)
  })
})

describe('useActiveGames', () => {
  it('drops an ended game from the banner without reading again', async () => {
    const realtime = fakeRealtime()
    const games = [
      createdGame({
        gameId: 'g1',
        participants: [participant('PLAYER_1', 'u1'), participant('PLAYER_2', 'system', { type: 'BOT' })],
        version: 3,
      }),
      createdGame({ gameId: 'g2', version: 5 }),
    ]
    const http = fakeHttp({ get: (path) => (path === '/api/queries/active-games' ? games : notFound()) })
    const { result: hook } = renderWithJoutio(() => useActiveGames('u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g1', 'g2']))
    expect(hook.current.data?.[0]?.opponent).toBeNull()

    const cancelled = createdGame({ gameId: 'g1', status: 'CANCELED', cancelReason: 'PLAYER_CANCELLED', version: 4 })
    act(() => realtime.push('/topic/queries/game/g1', value('game', 'g1', cancelled, 4)))
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g2']))
    expect(http.get.mock.calls.filter(([path]) => path === '/api/queries/active-games')).toHaveLength(1)
    expect(http.get.mock.calls.filter(([path]) => path.startsWith('/api/queries/game/'))).toHaveLength(0)
  })
})

describe('useGame', () => {
  it('shows a game unknown at opening once its value is pushed', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => notFound() })
    const { result: hook } = renderWithJoutio(() => useGame('g1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(hook.current.data).toBeNull())

    act(() => realtime.push('/topic/queries/game/g1', value('game', 'g1', createdGame())))
    await waitFor(() => expect(hook.current.data?.player2Name).toBe('Alan'))
  })
})
