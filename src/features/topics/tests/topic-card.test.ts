import { describe, expect, it } from 'vitest'
import { masteryOf } from '../domain/mastery.js'
import { cardOf, overlayCard } from '../domain/topic-card.js'
import { topicPermissions } from '../domain/topic-permissions.js'
import {
  onTopicEvent,
  onTopicFollowEvent,
  type TopicEvent,
  type TopicFollowResponse,
  type TopicPopularityResponse,
  type TopicResponse,
} from '../domain/topic-resource.js'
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
const topicEvent = (type: string, payload: object) =>
  ({ query: 'topic', key: 't1', version: 5, type, payload }) as TopicEvent

describe('onTopicEvent', () => {
  it('applies the events of the topic as theme does, and drops a deleted topic', () => {
    const at = '2026-12-02T10:00:00Z'
    const added = onTopicEvent(
      topic,
      topicEvent('TopicMemberAddedEvent', { topicId: 't1', memberId: 'w', role: 'WRITER', addedBy: 'u1', addedAt: at }),
    )
    expect(added?.team).toEqual({ u1: 'CREATOR', w: 'WRITER' })
    const removed = onTopicEvent(
      added!,
      topicEvent('TopicMemberRemovedEvent', { topicId: 't1', memberId: 'w', removedBy: 'u1', removedAt: at }),
    )
    expect(removed?.team).toEqual({ u1: 'CREATOR' })
    const closed = onTopicEvent(
      topic,
      topicEvent('TopicClosedEvent', { topicId: 't1', reason: 'Copie', closedBy: 'a', closedAt: at }),
    )
    expect(closed).toMatchObject({ status: 'DRAFT', closed: true, closedReason: 'Copie', updatedAt: at })
    expect(
      onTopicEvent(topic, topicEvent('TopicDeletedEvent', { topicId: 't1', deletedBy: 'u1', deletedAt: at })),
    ).toBeNull()
  })
})

describe('onTopicFollowEvent', () => {
  it('keeps the follow after an unfollow, unfollowed', () => {
    const follow: TopicFollowResponse = {
      playerId: 'u1',
      topicId: 't1',
      followed: true,
      changedAt: 'a',
      version: 0,
    }
    const event = {
      query: 'topic-follow',
      key: 'u1:t1',
      version: 1,
      type: 'TopicUnfollowedEvent',
      payload: { playerId: 'u1', topicId: 't1', unfollowedAt: 'b' },
    } as const
    expect(onTopicFollowEvent(follow, event)).toMatchObject({ followed: false, changedAt: 'b' })
  })
})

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
