import { describe, expect, it } from 'vitest'
import {
  createNotificationDeduplicator,
  notificationTarget,
  opensScreen,
  shouldToast,
  type NotificationLink,
} from '../domain/notification-target.js'

const now = Date.parse('2026-11-12T12:00:00Z')

const player = { playerId: 'u2', pseudonym: 'Ada', avatar: null, premium: false, suspended: false, guest: false }
const topic = { topicId: 't1' } as NonNullable<NotificationLink['topic']>

const notice = (patch: Partial<NotificationLink>): NotificationLink => ({
  notificationId: 'n1',
  type: 'FOLLOW',
  actor: player,
  sourceId: 's1',
  topic,
  gameId: null,
  expiresAt: null,
  read: false,
  ...patch,
})

describe('notificationTarget', () => {
  it("ouvre l'écran qui porte l'action de chaque type", () => {
    expect(notificationTarget(notice({ type: 'PLAYER_REGISTERED', actor: null, sourceId: 'new' }), now)).toEqual({
      kind: 'player',
      id: 'new',
    })
    expect(notificationTarget(notice({ type: 'FOLLOW' }), now)).toEqual({ kind: 'player', id: 'u2' })
    expect(notificationTarget(notice({ type: 'CHALLENGE_RECEIVED' }), now)).toEqual({
      kind: 'social',
      section: 'challenges',
    })
    expect(notificationTarget(notice({ type: 'WIZZ' }), now)).toEqual({ kind: 'room', id: 's1' })
    expect(notificationTarget(notice({ type: 'PLAYER_SEEKING' }), now)).toEqual({ kind: 'quick-match' })
    expect(notificationTarget(notice({ type: 'QUESTION_REPORTED', topic: null }), now)).toEqual({
      kind: 'question-report',
      reportId: 's1',
    })
    expect(notificationTarget(notice({ type: 'TOPIC_UNPUBLISHED' }), now)).toEqual({ kind: 'topic', topicId: 't1' })
    expect(notificationTarget(notice({ type: 'ACCOUNT_SUSPENDED' }), now)).toEqual({ kind: 'suspended' })
  })

  it("ouvre le sujet d'un ajout à son équipe, même depuis un push ouvert après l'échéance de livraison", () => {
    const push: NotificationLink = {
      notificationId: 'n1',
      type: 'TOPIC_MEMBER_ADDED',
      sourceId: 't1',
      gameId: null,
      expiresAt: '2026-11-12T11:00:00Z',
    }
    expect(notificationTarget(push, now)).toEqual({ kind: 'topic', topicId: 't1' })
  })

  it("ouvre au staff le dossier qu'une alerte désigne, même depuis un push", () => {
    const push = (type: NotificationLink['type']): NotificationLink => ({
      notificationId: 'n1',
      type,
      sourceId: 's1',
      gameId: null,
      expiresAt: null,
    })
    expect(notificationTarget(push('PLAYER_REPORTED'), now)).toEqual({ kind: 'player-report', reportId: 's1' })
    expect(notificationTarget(push('CONTENT_NOTICE_RECEIVED'), now)).toEqual({ kind: 'content-notice', noticeId: 's1' })
    expect(opensScreen(push('PLAYER_REPORTED'))).toBe(true)
  })

  it("n'ouvre rien pour un défi refusé", () => {
    expect(notificationTarget(notice({ type: 'CHALLENGE_DECLINED' }), now)).toEqual({ kind: 'none' })
    expect(opensScreen(notice({ type: 'CHALLENGE_DECLINED' }))).toBe(false)
  })

  it('ouvre les Salons pour un défi accepté, tant que son salon attend', () => {
    const rooms = { kind: 'social', section: 'rooms' }
    const open = notice({ type: 'CHALLENGE_ACCEPTED', roomId: 'r1' })
    expect(notificationTarget(open, now)).toEqual(rooms)
    expect(opensScreen(open)).toBe(true)

    const closed = notice({ type: 'CHALLENGE_ACCEPTED', roomId: null })
    expect(notificationTarget(closed, now)).toEqual({ kind: 'none' })
    expect(opensScreen(closed)).toBe(false)

    // Un push ne dit rien du salon.
    expect(notificationTarget(notice({ type: 'CHALLENGE_ACCEPTED' }), now)).toEqual(rooms)
  })

  it('mène un message au salon qui attend, au chat de la partie jouée, ou nulle part', () => {
    const message = (patch: Partial<NotificationLink>) => notice({ type: 'CHAT_MESSAGE', roomId: null, ...patch })
    expect(notificationTarget(message({ roomId: 'r1' }), now)).toEqual({ kind: 'room', id: 'r1' })
    expect(notificationTarget(message({ gameId: 'g1' }), now)).toEqual({ kind: 'chat', gameId: 'g1' })
    expect(notificationTarget(message({}), now)).toEqual({ kind: 'none' })
    expect(opensScreen(message({}))).toBe(false)
  })

  it('se replie quand la notification a expiré ou que sa cible manque', () => {
    expect(notificationTarget(notice({ type: 'WIZZ', expiresAt: '2026-11-12T11:00:00Z' }), now)).toEqual({
      kind: 'fallback',
      social: 'challenges',
      expired: true,
    })
    expect(notificationTarget(notice({ type: 'TOPIC_UNPUBLISHED', topic: null }), now)).toEqual({
      kind: 'fallback',
      social: null,
      expired: false,
    })
  })

  it('ouvre un push, qui ne porte ni acteur ni sujet', () => {
    const push: NotificationLink = { notificationId: 'n1', type: 'WIZZ', sourceId: 'r1', gameId: null, expiresAt: null }
    expect(notificationTarget(push, now)).toEqual({ kind: 'room', id: 'r1' })
  })
})

describe('shouldToast', () => {
  it("annonce une notification non lue et vivante quand l'app le permet", () => {
    expect(shouldToast(notice({}), true, now)).toBe(true)
  })

  it('se tait masquée, lue, expirée, ou pour une revanche', () => {
    expect(shouldToast(notice({}), false, now)).toBe(false)
    expect(shouldToast(notice({ read: true }), true, now)).toBe(false)
    expect(shouldToast(notice({ expiresAt: '2026-11-12T12:00:00Z' }), true, now)).toBe(false)
    expect(shouldToast(notice({ type: 'CHALLENGE_RECEIVED', gameId: 'g1' }), true, now)).toBe(false)
  })
})

describe('createNotificationDeduplicator', () => {
  it('laisse passer chaque notification une fois, en mémoire bornée', () => {
    const unique = createNotificationDeduplicator(2)
    expect(unique('a')).toBe(true)
    expect(unique('a')).toBe(false)
    expect(unique('b')).toBe(true)
    expect(unique('c')).toBe(true)
    expect(unique('a')).toBe(true)
  })
})
