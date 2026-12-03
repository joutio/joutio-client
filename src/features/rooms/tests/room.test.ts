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
import { preparationComplete, preparationStep, waitingStatusLabel } from '../domain/preparation.js'
import { onMatchmakingEvent } from '../domain/matchmaking-resource.js'
import {
  canCancel,
  onRoomEvent,
  opponentIdOf,
  reminderState,
  roomFailureKind,
  type RoomEvent,
  type RoomResponse,
} from '../domain/room-resource.js'
import { room, roomEvent, ticket, ticketEvent } from './room-fixture.js'

const resource = (overrides: Partial<RoomResponse>) =>
  room({ createdAt: '2026-11-16T10:00:00Z', expiresAt: '2026-11-16T11:00:00Z', ...overrides })

const fold = (start: RoomResponse, events: RoomEvent[]) => events.reduce(onRoomEvent, start)

const AT = '2026-11-11T10:00:00Z'

describe('onRoomEvent', () => {
  it('tracks presence, then each preparation step up to the game', () => {
    const shared = room({ origin: 'SHARED', status: 'WAITING_PLAYERS', initiatorId: 'p1', opponentId: null })
    const ready = fold(shared, [
      roomEvent('RoomEnteredEvent', {
        roomId: 'r1',
        playerId: 'p1',
        player: null,
        enteredAt: AT,
        presenceId: null,
        roomPlayerIds: ['p1'],
      }),
      roomEvent('RoomEnteredEvent', {
        roomId: 'r1',
        playerId: 'p2',
        player: null,
        enteredAt: AT,
        presenceId: null,
        roomPlayerIds: ['p1', 'p2'],
      }),
    ])
    expect(ready).toMatchObject({ participantId: 'p2', initiatorPresent: true, participantPresent: true })

    const launched = fold(ready, [
      roomEvent('RoomAllPlayersPresentEvent', { roomId: 'r1', presentAt: AT }),
      roomEvent('RoomPlayersLoadedEvent', { roomId: 'r1', loadedAt: AT }),
      roomEvent('RoomPlayedQuestionsLoadedEvent', { roomId: 'r1', playedQuestionIds: [], loadedAt: AT }),
      roomEvent('RoomQuestionsLoadedEvent', { roomId: 'r1', questions: [], loadedAt: AT }),
      roomEvent('RoomGameCreatedEvent', { roomId: 'r1', gameId: 'g1', gameCreatedAt: AT }),
    ])
    expect(launched).toMatchObject({ status: 'GAME_CREATED', gameId: 'g1' })
    expect(preparationComplete(launched.status)).toBe(true)
  })

  it('keeps the room open when a player leaves', () => {
    const present = room({ status: 'WAITING_PLAYERS', initiatorPresent: true, participantId: 'me' })
    const left = onRoomEvent(
      present,
      roomEvent('RoomLeftEvent', {
        roomId: 'r1',
        playerId: 'bob',
        leftAt: AT,
        presenceId: null,
        reason: 'LEFT',
        roomPlayerIds: ['bob', 'me'],
      }),
    )
    expect(left).toMatchObject({ status: 'WAITING_PLAYERS', initiatorPresent: false })
  })

  it('waits for the players once the invitation is accepted, and ends on a refusal', () => {
    const accepted = onRoomEvent(
      room({ remindableAt: AT }),
      roomEvent('RoomAcceptedEvent', {
        roomId: 'r1',
        topicId: 't1',
        initiatorId: 'bob',
        opponentId: 'me',
        origin: 'CHALLENGE',
        expiresAt: '2026-11-11T10:10:00Z',
        acceptedAt: AT,
      }),
    )
    expect(accepted).toMatchObject({ status: 'WAITING_PLAYERS', expiresAt: '2026-11-11T10:10:00Z', remindableAt: null })
    const declined = onRoomEvent(
      room(),
      roomEvent('RoomDeclinedEvent', {
        roomId: 'r1',
        topicId: 't1',
        initiatorId: 'bob',
        opponentId: 'me',
        origin: 'CHALLENGE',
        declinedAt: AT,
      }),
    )
    expect(declined.status).toBe('DECLINED')
  })

  it('keeps the terminal state of a purged room on screen', () => {
    const expired = room({ status: 'EXPIRED' })
    expect(onRoomEvent(expired, roomEvent('RoomPurgedEvent', { roomId: 'r1', purgedAt: AT }))).toBe(expired)
  })
})

describe('reminderState', () => {
  const waiting = room({ status: 'WAITING_PLAYERS', initiatorId: 'p1', opponentId: 'p2', initiatorPresent: true })

  it('lets a present player call the absent opponent, then waits for the cadence', () => {
    expect(reminderState(waiting, 'p1', 0)).toEqual({ available: true, cooldownEndsAt: null })
    const reminded = onRoomEvent(
      waiting,
      roomEvent('RoomRemindedEvent', {
        roomId: 'r1',
        playerId: 'p1',
        targetId: 'p2',
        stage: 'PRESENCE',
        topicId: 't1',
        sourceGameId: null,
        expiresAt: '2026-11-11T10:10:00Z',
        remindedAt: AT,
        remindableAt: '2026-11-11T10:00:10Z',
      }),
    )
    const cooldownEndsAt = Date.parse('2026-11-11T10:00:10Z')
    expect(reminderState(reminded, 'p1', cooldownEndsAt - 1)).toEqual({ available: false, cooldownEndsAt })
    expect(reminderState(reminded, 'p1', cooldownEndsAt).available).toBe(true)
    expect(reminded.remindableAt).toBeNull()
  })

  it('is unavailable while the room is still an invitation', () => {
    expect(reminderState(room({ initiatorId: 'p1', initiatorPresent: true }), 'p1', 0).available).toBe(false)
  })
})

describe('room failure', () => {
  it('keeps the server reason of a failed room', () => {
    const failed = onRoomEvent(
      room(),
      roomEvent('RoomFailedEvent', { roomId: 'r1', reason: 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE', failedAt: AT }),
    )
    expect(failed).toMatchObject({ status: 'FAILED', failureReason: 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE' })
  })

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

describe('onMatchmakingEvent', () => {
  it('goes from searching to completed with its room and opponent', () => {
    const matched = onMatchmakingEvent(
      ticket(),
      ticketEvent('MatchmakingMatchedEvent', {
        matchmakingId: 'm1',
        opponentId: 'p2',
        roomId: 'r1',
        vsBot: false,
        matchedAt: AT,
      }),
    )
    expect(matched).toMatchObject({ status: 'COMPLETED', roomId: 'r1', opponentId: 'p2' })
    expect(
      onMatchmakingEvent(ticket(), ticketEvent('MatchmakingExpiredEvent', { matchmakingId: 'm1', expiredAt: AT })),
    ).toMatchObject({ status: 'EXPIRED' })
  })
})

describe('roomsWaitingForViewer', () => {
  const mine = (overrides: Partial<RoomResponse>) =>
    resource({
      status: 'WAITING_PLAYERS',
      origin: 'SHARED',
      initiatorId: 'me',
      opponentId: null,
      participantId: 'bob',
      participantPresent: true,
      ...overrides,
    })

  it('counts rooms where the opponent waits for the viewer, initiator or guest', () => {
    const guest = resource({ roomId: 'r2', status: 'WAITING_PLAYERS', participantId: 'me', initiatorPresent: true })
    expect(isWaitingForViewer(mine({}), 'me')).toBe(true)
    expect(isWaitingForViewer(guest, 'me')).toBe(true)
    expect(roomsWaitingForViewer([mine({}), guest], 'me')).toBe(2)
  })

  it('ignores rooms where the viewer is there, nobody waits, a bot plays or preparation started', () => {
    expect(isWaitingForViewer(mine({ initiatorPresent: true }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ participantPresent: false }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ vsBot: true }), 'me')).toBe(false)
    expect(isWaitingForViewer(mine({ status: 'FETCHING_PLAYERS' }), 'me')).toBe(false)
    expect(roomsWaitingForViewer(undefined, 'me')).toBe(0)
  })
})

describe('Défis', () => {
  it('splits received and sent invitations from rooms waiting for the players', () => {
    const rooms = [
      resource({ roomId: 'late', expiresAt: '2026-11-16T12:00:00Z' }),
      resource({ roomId: 'soon', expiresAt: '2026-11-16T10:30:00Z' }),
      resource({ roomId: 'sent', initiatorId: 'me', opponentId: 'bob' }),
      resource({ roomId: 'accepted', status: 'WAITING_PLAYERS' }),
      resource({ roomId: 'link', status: 'WAITING_PLAYERS', origin: 'SHARED', initiatorId: 'me', opponentId: null }),
      resource({ roomId: 'bot', status: 'WAITING_PLAYERS', origin: 'BOT', vsBot: true }),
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
    expect(incomingRematch([resource({ origin: 'REMATCH', initiatorId: 'me' })], 'me')).toBeUndefined()
  })

  it('pushes the invitation reminder 10 minutes away', () => {
    const now = Date.parse('2026-11-16T10:00:00Z')
    expect(invitationReminderDelay({ remindableAt: '2026-11-16T10:05:00Z' }, now)).toBe(5 * 60 * 1000)
    expect(invitationReminderDelay(afterInvitationReminder({ remindableAt: null }, now), now)).toBe(10 * 60 * 1000)
  })
})

describe('room resource', () => {
  it('names the other player and the one who may cancel', () => {
    expect(opponentIdOf(resource({}), 'me')).toBe('bob')
    expect(opponentIdOf(resource({ initiatorId: 'me', opponentId: 'bob' }), 'me')).toBe('bob')
    expect(opponentIdOf(resource({ initiatorId: 'me', opponentId: null, participantId: 'eve' }), 'me')).toBe('eve')
    expect(opponentIdOf(resource({ initiatorId: 'me', opponentId: null }), 'me')).toBeNull()
    expect(canCancel(resource({ initiatorId: 'me' }), 'me')).toBe(true)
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
