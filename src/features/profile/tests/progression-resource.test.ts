import { describe, expect, it } from 'vitest'
import { badgeViewOf } from '../domain/badges.js'
import { onUserStatusEvent, type UserStatusResponse } from '../domain/player-resources.js'
import { duelStatsOf, onBadgeProgressEvent, type BadgeProgressResponse } from '../domain/progression-resource.js'

const progress: BadgeProgressResponse = {
  playerId: 'u1',
  counters: {
    humanDuels: 1,
    humanWins: 1,
    winStreak: { current: 1, best: 1 },
    perfectDuels: 0,
    fastAnswers: 0,
    imageCorrectAnswers: 0,
    topicXp: {},
    dayStreak: { currentStreak: 1, longestStreak: 1, lastActiveDay: '2026-12-01' },
    followersGained: 0,
    challengesSent: 0,
  },
  badges: [],
  version: 1,
}
const event = { query: 'badge-progress', key: 'u1', version: 2 } as const

describe('badge-progress', () => {
  it('adds an earned badge once', () => {
    const earned = {
      ...event,
      type: 'BadgeEarnedEvent',
      payload: { playerId: 'u1', badge: 'FIRST_WIN', earnedAt: '2026-12-01T10:00:00Z', gameId: 'g1' },
    } as const
    const after = onBadgeProgressEvent(progress, earned)
    expect(after.badges).toEqual(['FIRST_WIN'])
    expect(onBadgeProgressEvent(after, earned).badges).toEqual(['FIRST_WIN'])
  })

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

describe('user-status', () => {
  it('drops the status of a deleted account', () => {
    const status: UserStatusResponse = {
      userId: 'u1',
      status: 'ACTIVE',
      suspendedUntil: null,
      premium: false,
      premiumUntil: null,
      version: 1,
    }
    const deleted = {
      query: 'user-status',
      key: 'u1',
      version: 2,
      type: 'UserStatusDeletedEvent',
      payload: { userId: 'u1' },
    } as const
    expect(onUserStatusEvent(status, deleted)).toBeNull()
  })
})
