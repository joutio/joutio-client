// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QUERY_NOT_FOUND } from '../../../core/catalog/use-joutio-query.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { GameRewardResponse } from '../domain/game-resources.js'
import { useActiveGames, useGame, useGameResult } from '../hooks/use-game.js'
import { createdGame, event } from './game-fixture.js'

const finished = createdGame({ status: 'FINISHED', player1Score: 120, player2Score: 90, winnerId: 'u1', version: 30 })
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
  it('composes the game, seen by the reader, with its reward, pushed once profile has computed it', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({
      get: (path) => {
        if (path === '/api/queries/game/g1') return value('game', 'g1', finished, 30)
        if (path.startsWith('/api/queries/game-reward/')) return notFound()
        if (path.startsWith('/api/queries/topic/'))
          return value('topic', 't1', { topicId: 't1', names: { fr: 'Histoire' } })
        return notFound()
      },
    })
    const { result: hook } = renderWithJoutio(() => useGameResult('g1', 'u1'), { http, realtime: realtime.transport })

    await waitFor(() => expect(hook.current.data?.topic.names).toEqual({ fr: 'Histoire' }))
    expect(hook.current.data).toMatchObject({ myScore: 120, reward: null, progression: { rating: 1000 } })

    act(() => realtime.push('/topic/queries/game-reward/u1:g1', value('game-reward', 'u1:g1', reward)))
    await waitFor(() => expect(hook.current.data?.reward).toEqual({ xp: 150, victoryBonus: 30 }))
    expect(hook.current.data).toMatchObject({
      progression: { rating: 818, peakRating: 818, ratedGames: 4 },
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
      createdGame({ gameId: 'g1', opponent: 'BOT', player2Id: 'system', version: 3 }),
      createdGame({ gameId: 'g2', version: 5 }),
    ]
    const http = fakeHttp({ get: (path) => (path === '/api/games/active' ? games : notFound()) })
    const { result: hook } = renderWithJoutio(() => useActiveGames('u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g1', 'g2']))
    expect(hook.current.data?.[0]?.opponent).toBeNull()

    act(() =>
      realtime.push(
        '/topic/queries/game/g1',
        event('GameCancelledEvent', 4, {
          gameId: 'g1',
          reason: 'PLAYER_CANCELLED',
          cancelledAt: '2026-12-01T10:01:00Z',
        }),
      ),
    )
    await waitFor(() => expect(hook.current.data?.map((game) => game.gameId)).toEqual(['g2']))
    expect(http.get.mock.calls.filter(([path]) => path === '/api/games/active')).toHaveLength(1)
    expect(http.get.mock.calls.filter(([path]) => path.startsWith('/api/queries/game/'))).toHaveLength(0)
  })
})

describe('useGame', () => {
  it('reads a game unknown at opening again when its creation arrives', async () => {
    const realtime = fakeRealtime()
    let projected = false
    const http = fakeHttp({
      get: (path) =>
        path === '/api/queries/game/g1' && projected ? value('game', 'g1', createdGame(), 1) : notFound(),
    })
    const { result: hook } = renderWithJoutio(() => useGame('g1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(hook.current.data).toBeNull())

    projected = true
    act(() => realtime.push('/topic/queries/game/g1', event('GameCreatedEvent', 1, {} as never)))
    await waitFor(() => expect(hook.current.data?.player2Name).toBe('Alan'))
  })
})
