import { describe, expect, it } from 'vitest'
import {
  defisSections,
  incomingRematch,
  isWaitingForViewer,
  pendingInvitations,
  roomsWaitingForViewer,
} from '../domain/room-view.js'
import { afterInvitationReminder, invitationReminderDelay } from '../domain/reminder.js'
import { joinRefusalOf } from '../hooks/use-join-refusal.js'
import { preparationStep, waitingStatusLabel } from '../domain/preparation.js'
import { canCancel, opponentIdOf, reminderState, roomFailureKind, type RoomResponse } from '../domain/room-resource.js'
import { participant, room } from './room-fixture.js'

const resource = (overrides: Partial<RoomResponse>) =>
  room({ createdAt: '2026-11-16T10:00:00Z', expiresAt: '2026-11-16T11:00:00Z', ...overrides })

describe('reminderState', () => {
  const waiting = room({
    status: 'WAITING_PLAYERS',
    participants: [participant('p1', 'INITIATOR', { present: true }), participant('p2', 'INVITEE')],
  })

  it('lets a present player call the absent opponent, then waits for the cadence', () => {
    expect(reminderState(waiting, 'p1', 0)).toEqual({ available: true, cooldownEndsAt: null })
    const reminded = room({
      status: 'WAITING_PLAYERS',
      participants: [
        participant('p1', 'INITIATOR', { present: true, remindableAt: '2026-11-11T10:00:10Z' }),
        participant('p2', 'INVITEE'),
      ],
    })
    const cooldownEndsAt = Date.parse('2026-11-11T10:00:10Z')
    expect(reminderState(reminded, 'p1', cooldownEndsAt - 1)).toEqual({ available: false, cooldownEndsAt })
    expect(reminderState(reminded, 'p1', cooldownEndsAt).available).toBe(true)
  })

  it('is unavailable while the room is still an invitation', () => {
    const invitation = room({
      participants: [participant('p1', 'INITIATOR', { present: true }), participant('p2', 'INVITEE')],
    })
    expect(reminderState(invitation, 'p1', 0).available).toBe(false)
  })
})

describe('room failure', () => {
  it('maps reasons to the message to show', () => {
    expect(roomFailureKind('TOPIC_NOT_AVAILABLE_IN_LANGUAGE')).toBe('language')
    expect(roomFailureKind('TOPIC_UNAVAILABLE')).toBe('topic')
    expect(roomFailureKind('QUESTION_DRAW_TIMEOUT')).toBe('timeout')
    expect(roomFailureKind('QUESTION_DRAW_FAILED')).toBe('unknown')
    expect(roomFailureKind(null)).toBe('unknown')
  })
})

describe('preparation', () => {
  it('maps server statuses to the four steps', () => {
    expect(preparationStep('WAITING_PLAYERS')).toBe(0)
    expect(preparationStep('FETCHING_QUESTIONS')).toBe(2)
    expect(preparationStep('GAME_CREATED')).toBe(3)
    expect(preparationStep('COMPLETED')).toBe(4)
  })

  it('names who the room waits for', () => {
    expect(waitingStatusLabel({ playerPresent: true, opponentPresent: true, opponentLabel: 'Sofia R.' })).toBe(
      'Les deux joueurs sont là',
    )
    expect(waitingStatusLabel({ playerPresent: true, opponentPresent: false, opponentLabel: 'Sofia R.' })).toBe(
      'En attente de Sofia R.',
    )
    expect(waitingStatusLabel({ playerPresent: true, opponentPresent: false, opponentLabel: null })).toBe(
      "En attente d'un adversaire",
    )
  })
})

describe('roomsWaitingForViewer', () => {
  const mine = (overrides: Partial<RoomResponse>) =>
    resource({
      status: 'WAITING_PLAYERS',
      origin: 'SHARED',
      participants: [participant('me', 'INITIATOR'), participant('bob', 'GUEST', { present: true })],
      ...overrides,
    })

  it('counts rooms where the opponent waits for the viewer, initiator or guest', () => {
    const guest = resource({
      roomId: 'r2',
      status: 'WAITING_PLAYERS',
      participants: [participant('bob', 'INITIATOR', { present: true }), participant('me', 'GUEST')],
    })
    expect(isWaitingForViewer(mine({}), 'me')).toBe(true)
    expect(isWaitingForViewer(guest, 'me')).toBe(true)
    expect(roomsWaitingForViewer([mine({}), guest], 'me')).toBe(2)
  })

  it('ignores rooms where the viewer is there, nobody waits, a bot plays or preparation started', () => {
    const bothPresent = [
      participant('me', 'INITIATOR', { present: true }),
      participant('bob', 'GUEST', { present: true }),
    ]
    const nobodyPresent = [participant('me', 'INITIATOR'), participant('bob', 'GUEST')]
    expect(isWaitingForViewer(mine({ participants: bothPresent }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ participants: nobodyPresent }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ origin: 'BOT' }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ status: 'FETCHING_PLAYERS' }), 'me')).toBe(false)
    expect(roomsWaitingForViewer(undefined, 'me')).toBe(0)
  })
})

describe('Défis', () => {
  it('splits received and sent invitations from rooms waiting for the players', () => {
    const rooms = [
      resource({ roomId: 'late', expiresAt: '2026-11-16T12:00:00Z' }),
      resource({ roomId: 'soon', expiresAt: '2026-11-16T10:30:00Z' }),
      resource({ roomId: 'sent', participants: [participant('me', 'INITIATOR'), participant('bob', 'INVITEE')] }),
      resource({ roomId: 'accepted', status: 'WAITING_PLAYERS' }),
      resource({
        roomId: 'link',
        status: 'WAITING_PLAYERS',
        origin: 'SHARED',
        participants: [participant('me', 'INITIATOR')],
      }),
      resource({ roomId: 'bot', status: 'WAITING_PLAYERS', origin: 'BOT' }),
      resource({ roomId: 'preparing', status: 'FETCHING_PLAYERS' }),
    ]
    const sections = defisSections(rooms, 'me')
    expect(sections.received.map((room) => room.roomId)).toEqual(['soon', 'late'])
    expect(sections.sent.map((room) => room.roomId)).toEqual(['sent'])
    expect(sections.waiting.map((room) => room.roomId)).toEqual(['accepted', 'link'])
    expect(pendingInvitations(rooms, 'me')).toBe(2)
  })

  it('finds the rematch waiting for an answer', () => {
    const rematch = resource({ roomId: 'rematch', origin: 'REMATCH' })
    expect(incomingRematch([resource({}), rematch], 'me')?.roomId).toBe('rematch')
    const sentRematch = resource({
      origin: 'REMATCH',
      participants: [participant('me', 'INITIATOR'), participant('bob', 'INVITEE')],
    })
    expect(incomingRematch([sentRematch], 'me')).toBeUndefined()
  })

  it('pushes the invitation reminder 10 minutes away', () => {
    const now = Date.parse('2026-11-16T10:00:00Z')
    expect(invitationReminderDelay({ remindableAt: '2026-11-16T10:05:00Z' }, now)).toBe(5 * 60 * 1000)
    expect(invitationReminderDelay(afterInvitationReminder({ remindableAt: null }, now), now)).toBe(10 * 60 * 1000)
  })
})

describe('room resource', () => {
  it('names the other player and the one who may cancel', () => {
    const challenged = resource({ participants: [participant('me', 'INITIATOR'), participant('bob', 'INVITEE')] })
    const joined = resource({ participants: [participant('me', 'INITIATOR'), participant('eve', 'GUEST')] })
    const alone = resource({ participants: [participant('me', 'INITIATOR')] })
    expect(opponentIdOf(resource({}), 'me')).toBe('bob')
    expect(opponentIdOf(challenged, 'me')).toBe('bob')
    expect(opponentIdOf(joined, 'me')).toBe('eve')
    expect(opponentIdOf(alone, 'me')).toBeNull()
    expect(canCancel(challenged, 'me')).toBe(true)
    expect(canCancel(resource({}), 'me')).toBe(false)
  })
})

describe('joinRefusalOf', () => {
  it('maps the server problems to the refusal shown', () => {
    expect(joinRefusalOf('urn:joutio:room:alreadyFull')).toBe('FULL')
    expect(joinRefusalOf('urn:joutio:room:invitationPending')).toBe('NOT_INVITED')
    expect(joinRefusalOf('urn:joutio:room:notFound')).toBe('GONE')
    expect(joinRefusalOf('urn:joutio:bff:player:unavailable')).toBe('UNAVAILABLE')
  })
})
