import { describe, expect, it } from 'vitest'
import { masteryOf } from '../domain/mastery.js'
import { cardOf, overlayCard } from '../domain/topic-card.js'
import { topicPermissions } from '../domain/topic-permissions.js'
import { type TopicPopularityResponse, type TopicResponse } from '../domain/topic-resource.js'
import type { TopicCardView } from '../types.js'

const card = {
  topicId: 't1',
  names: { fr: 'Histoire' },
  followed: false,
  followersCount: 3,
} as unknown as TopicCardView
const topic: TopicResponse = {
  topicId: 't1',
  names: { fr: 'Histoire de France' },
  descriptions: { fr: 'Des Gaulois à nos jours' },
  category: 'HISTORY',
  imageUrl: null,
  bannerUrl: null,
  pictogramUrl: null,
  titles: {},
  status: 'PUBLISHED',
  official: true,
  closed: false,
  closedReason: null,
  creatorId: 'u1',
  updatedBy: 'u1',
  createdAt: '2026-12-01T10:00:00Z',
  updatedAt: '2026-12-01T10:00:00Z',
  team: { u1: 'CREATOR' },
  version: 4,
}
const stats: TopicPopularityResponse = {
  topicId: 't1',
  followers: 12,
  games: 7,
  approvedQuestions: 40,
  freshAt: null,
  version: 2,
}

describe('cardOf', () => {
  it('composes the card from the topic, its popularity and the follow of the reader', () => {
    expect(cardOf(topic, stats, new Set(['t1']))).toMatchObject({
      names: { fr: 'Histoire de France' },
      description: 'Des Gaulois à nos jours',
      followersCount: 12,
      questionsCount: 40,
      followed: true,
      status: 'PUBLISHED',
    })
  })
})

describe('overlayCard', () => {
  it('takes the follow of the reader, the live topic and its live popularity', () => {
    expect(overlayCard(card, new Set(['t1']), topic, stats)).toMatchObject({
      followed: true,
      names: { fr: 'Histoire de France' },
      official: true,
      followersCount: 12,
    })
  })

  it('keeps the card as relayed while the resources are not read', () => {
    expect(overlayCard(card, undefined, undefined)).toEqual(card)
  })
})

describe('topicPermissions', () => {
  it('mirrors the rule of theme', () => {
    expect(topicPermissions('CREATOR', false)).toMatchObject({ canManage: true, canAddMembers: false })
    expect(topicPermissions('ADMIN', false)).toMatchObject({ canContribute: true, canManage: false })
    expect(topicPermissions('ADMIN', true)).toMatchObject({ canManage: true, canAddMembers: true })
    expect(topicPermissions('WRITER', true)).toMatchObject({ canContribute: true, canManage: false })
    expect(topicPermissions(null, true)).toMatchObject({ role: null, canContribute: false })
  })
})

describe('masteryOf', () => {
  it('mirrors the tiers of profile', () => {
    expect(masteryOf(0)).toEqual({ tier: 'FER', nextTier: 'BRONZE', progressPercent: 0, remainingXp: 500 })
    expect(masteryOf(1000)).toMatchObject({ tier: 'BRONZE', progressPercent: 50, remainingXp: 500 })
    expect(masteryOf(50_000)).toEqual({ tier: 'DIAMANT', nextTier: null, progressPercent: 100, remainingXp: 0 })
  })
})
