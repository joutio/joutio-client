import { describe, expect, it } from 'vitest'
import { composePlayer, type PlayerParts } from '../domain/player-sheet.js'
import { SYSTEM_USER_ID } from '../domain/player-resources.js'

const NOW = Date.parse('2026-11-26T10:00:00Z')
const parts = (userId: string, overrides: Partial<PlayerParts> = {}): PlayerParts => ({
  profile: {
    userId,
    pseudonym: 'Léa',
    avatarOptions: null,
    country: 'FR',
    bio: 'Salut',
    bannerUrl: null,
    equippedTitle: 't1:OR',
    version: 3,
  },
  progression: {
    userId,
    rating: 640,
    peakRating: 700,
    ratedGames: 12,
    badges: [],
    gamesPlayed: 10,
    wins: 6,
    losses: 4,
    draws: 0,
    bestScore: 900,
    currentWinStreak: 1,
    bestWinStreak: 3,
    version: 5,
  },
  counts: { userId, following: 2, followers: 7, version: 1 },
  status: {
    userId,
    status: 'ACTIVE',
    suspendedUntil: null,
    premium: true,
    premiumUntil: '2026-12-01T00:00:00Z',
    version: 2,
  },
  presence: { userId, status: 'ONLINE', lastSeenAt: null, version: 1 },
  relation: { viewerId: 'me', targetId: userId, following: true, blocked: false, blockedBy: false, version: 1 },
  ...overrides,
})

describe('composePlayer', () => {
  it('composes the sheet seen by the viewer', () => {
    expect(composePlayer(parts('lea'), 'me', NOW)).toMatchObject({
      userId: 'lea',
      isMe: false,
      following: true,
      premium: true,
      suspended: false,
      followersCount: 7,
      progression: { rating: 640 },
      stats: { played: 10, winPercent: 60 },
      presence: { status: 'ONLINE' },
      bot: false,
    })
  })

  it('reads Premium and suspension at the given instant', () => {
    const lapsed = parts('lea', {
      status: {
        userId: 'lea',
        status: 'SUSPENDED',
        suspendedUntil: '2026-11-27T00:00:00Z',
        premium: true,
        premiumUntil: '2026-11-01T00:00:00Z',
        version: 4,
      },
    })
    expect(composePlayer(lapsed, 'me', NOW)).toMatchObject({ premium: false, suspended: true })
  })

  it('shows only the identity of the bot', () => {
    const bot = composePlayer(parts(SYSTEM_USER_ID), 'me', NOW)
    expect(bot).toMatchObject({ bot: true, bio: null, followersCount: 0, presence: null, premium: false })
    expect(bot.stats?.played).toBe(0)
  })
})
