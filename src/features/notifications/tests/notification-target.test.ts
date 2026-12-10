import { describe, expect, it } from 'vitest'
import {
  createNotificationDeduplicator,
  noticeOf,
  notificationTarget,
  opensScreen,
  shouldToast,
  type NotificationLink,
} from '../domain/notification-target.js'

const now = Date.parse('2026-11-12T12:00:00Z')

const notice = (patch: Partial<NotificationLink>): NotificationLink => ({
  notificationId: 'n1',
  type: 'FOLLOW',
  actorId: 'u2',
  sourceId: 's1',
  topicId: 't1',
  gameId: null,
  expiresAt: null,
  readAt: null,
  ...patch,
})

describe('notificationTarget', () => {
  it('opens the screen that offers the action of each type', () => {
    expect(notificationTarget(notice({ type: 'FOLLOW' }), now)).toEqual({ kind: 'player', id: 'u2' })
    expect(notificationTarget(notice({ type: 'CHALLENGE_RECEIVED' }), now)).toEqual({
      kind: 'challenges',
      tab: 'received',
    })
    expect(notificationTarget(notice({ type: 'WIZZ' }), now)).toEqual({ kind: 'room', id: 's1' })
    expect(notificationTarget(notice({ type: 'QUESTION_REPORTED' }), now)).toEqual({
      kind: 'question-reports',
      topicId: 't1',
      reportId: 's1',
    })
    expect(notificationTarget(notice({ type: 'TOPIC_UNPUBLISHED' }), now)).toEqual({ kind: 'topic', topicId: 't1' })
    expect(notificationTarget(notice({ type: 'ACCOUNT_SUSPENDED' }), now)).toEqual({ kind: 'suspended' })
  })

  it('opens nothing for an accepted or declined challenge, even with a game', () => {
    expect(notificationTarget(notice({ type: 'CHALLENGE_DECLINED' }), now)).toEqual({ kind: 'none' })
    expect(notificationTarget(notice({ type: 'ROOM_ACCEPTED', gameId: 'g1' }), now)).toEqual({ kind: 'none' })
    expect(opensScreen('ROOM_ACCEPTED')).toBe(false)
  })

  it('falls back when expired or when the target is missing', () => {
    expect(notificationTarget(notice({ type: 'WIZZ', expiresAt: '2026-11-12T11:00:00Z' }), now)).toEqual({
      kind: 'fallback',
      challenges: 'received',
      expired: true,
    })
    expect(notificationTarget(notice({ type: 'TOPIC_UNPUBLISHED', topicId: null }), now)).toEqual({
      kind: 'fallback',
      challenges: null,
      expired: false,
    })
  })
})

describe('noticeOf', () => {
  it('reads a pushed notification as an unread inbox line with its actor', () => {
    const pushed = {
      notificationId: 'n1',
      recipientId: 'u1',
      type: 'FOLLOW',
      sourceId: 's1',
      topicId: null,
      gameId: null,
      topicUnpublishReason: null,
      expiresAt: null,
      createdAt: '2026-11-12T10:00:00Z',
      actor: { playerId: 'u2', pseudonym: 'Ada' },
    } as const
    const notice = noticeOf(pushed)
    expect(notice).toMatchObject({ notificationId: 'n1', actorId: 'u2', readAt: null, version: 0 })
    expect(notice).not.toHaveProperty('actor')
  })
})

describe('shouldToast', () => {
  it('announces an unread, live notification when the app allows it', () => {
    expect(shouldToast(notice({}), true, now)).toBe(true)
    expect(shouldToast(notice({ readAt: undefined }), true, now)).toBe(true)
  })

  it('stays silent when hidden, read, expired, or for a rematch', () => {
    expect(shouldToast(notice({}), false, now)).toBe(false)
    expect(shouldToast(notice({ readAt: '2026-11-12T11:00:00Z' }), true, now)).toBe(false)
    expect(shouldToast(notice({ expiresAt: '2026-11-12T12:00:00Z' }), true, now)).toBe(false)
    expect(shouldToast(notice({ type: 'CHALLENGE_RECEIVED', gameId: 'g1' }), true, now)).toBe(false)
  })
})

describe('createNotificationDeduplicator', () => {
  it('lets each notification through once, in a bounded memory', () => {
    const unique = createNotificationDeduplicator(2)
    expect(unique('a')).toBe(true)
    expect(unique('a')).toBe(false)
    expect(unique('b')).toBe(true)
    expect(unique('c')).toBe(true)
    expect(unique('a')).toBe(true)
  })
})
