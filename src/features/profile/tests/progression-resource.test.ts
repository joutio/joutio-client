import { describe, expect, it } from 'vitest'
import { badgeViewOf } from '../domain/badges.js'
import { duelStatsOf } from '../domain/progression-resource.js'

describe('badge-progress', () => {
  it('names a badge from the catalog', () => {
    expect(badgeViewOf('DUELIST_DIAMANT')).toEqual({
      code: 'DUELIST_DIAMANT',
      label: 'Mythe vivant',
      family: 'VOLUME',
      tier: 'DIAMANT',
    })
  })
})

describe('duelStatsOf', () => {
  it('counts the human duels from their outcomes', () => {
    const stats = duelStatsOf({
      playerId: 'u1',
      rating: 220,
      peakRating: 230,
      ratedGames: 4,
      wins: 3,
      draws: 1,
      losses: 0,
      winStreak: { current: 2, best: 3 },
      bestScore: 900,
      version: 4,
    })
    expect(stats).toMatchObject({ played: 4, winPercent: 75 })
  })
})
