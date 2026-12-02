import { describe, expect, it } from 'vitest'
import { Room } from '../domain/room.js'
import {
  defisSections,
  incomingRematch,
  isWaitingForViewer,
  pendingInvitations,
  roomsWaitingForViewer,
} from '../domain/room-view.js'
import { afterInvitationReminder, invitationReminderDelay } from '../domain/reminder.js'
import { joinRefusalOf } from '../hooks/use-room-stream.js'
import { preparationComplete, preparationStep, waitingStatusLabel } from '../domain/preparation.js'
import { canCancel, onRoomsByPlayerEvent, opponentIdOf, type RoomResponse } from '../domain/room-resource.js'
import { Matchmaking } from '../domain/matchmaking.js'
import type { RoomEvent } from '../domain/room-event.js'

const fold = (events: RoomEvent[]) => events.reduce((room, event) => room.onRoomEvent(event), Room.empty('r1'))

const created: RoomEvent = {
  type: 'ROOM_CREATED',
  roomId: 'r1',
  topicId: 't1',
  initiatorId: 'p1',
  opponentId: null,
  vsBot: false,
  origin: 'SHARED',
  status: 'WAITING_PLAYERS',
  sourceGameId: null,
  expiresAt: '2026-11-11T10:02:00Z',
}
const invited: RoomEvent = {
  ...created,
  opponentId: 'p2',
  origin: 'REMATCH',
  status: 'INVITED',
  sourceGameId: 'g0',
  expiresAt: '2026-11-11T10:00:10Z',
}

describe('Room.onRoomEvent', () => {
  it('tracks presence, then each preparation step up to the game', () => {
    const room = fold([
      created,
      { type: 'ROOM_ENTERED', roomId: 'r1', playerId: 'p1' },
      { type: 'ROOM_ENTERED', roomId: 'r1', playerId: 'p2' },
      { type: 'ROOM_ALL_PRESENT', roomId: 'r1' },
      { type: 'ROOM_PLAYERS_LOADED', roomId: 'r1' },
      { type: 'ROOM_PLAYED_QUESTIONS_LOADED', roomId: 'r1' },
      { type: 'ROOM_QUESTIONS_LOADED', roomId: 'r1' },
      { type: 'ROOM_GAME_CREATED', roomId: 'r1', gameId: 'g1' },
    ])
    expect(room.participantId).toBe('p2')
    expect(room.initiatorPresent && room.participantPresent).toBe(true)
    expect(room.status).toBe('GAME_CREATED')
    expect(room.gameId).toBe('g1')
    expect(preparationComplete(room.status)).toBe(true)
  })

  it('keeps the room open when a player leaves', () => {
    const room = fold([
      created,
      { type: 'ROOM_ENTERED', roomId: 'r1', playerId: 'p1' },
      { type: 'ROOM_LEFT', roomId: 'r1', playerId: 'p1' },
    ])
    expect(room.status).toBe('WAITING_PLAYERS')
    expect(room.initiatorPresent).toBe(false)
  })
})

describe('invitation', () => {
  it('starts invited, then waits for the players once accepted', () => {
    expect(fold([invited]).status).toBe('INVITED')
    expect(fold([invited]).sourceGameId).toBe('g0')
    const accepted = fold([invited, { type: 'ROOM_ACCEPTED', roomId: 'r1', expiresAt: '2026-11-12T10:00:00Z' }])
    expect(accepted.status).toBe('WAITING_PLAYERS')
    expect(accepted.expiresAt).toBe('2026-11-12T10:00:00Z')
  })

  it('ends on a refusal', () => {
    expect(fold([invited, { type: 'ROOM_DECLINED', roomId: 'r1' }]).status).toBe('DECLINED')
  })
})

describe('reminderState', () => {
  const waiting = fold([
    { ...invited, origin: 'CHALLENGE', status: 'WAITING_PLAYERS' },
    { type: 'ROOM_ENTERED', roomId: 'r1', playerId: 'p1' },
  ])

  it('lets a present player call the absent opponent, then waits for the cadence', () => {
    expect(waiting.reminderState('p1', 0)).toEqual({ available: true, cooldownEndsAt: null })
    const reminded = waiting.onRoomEvent({
      type: 'ROOM_REMINDED',
      roomId: 'r1',
      playerId: 'p1',
      targetId: 'p2',
      stage: 'PRESENCE',
      remindedAt: '2026-11-11T10:00:00Z',
      remindableAt: '2026-11-11T10:00:10Z',
    })
    const cooldownEndsAt = Date.parse('2026-11-11T10:00:10Z')
    expect(reminded.reminderState('p1', cooldownEndsAt - 1)).toEqual({ available: false, cooldownEndsAt })
    expect(reminded.reminderState('p1', cooldownEndsAt).available).toBe(true)
  })

  it('is unavailable while the room is still an invitation', () => {
    expect(fold([invited]).reminderState('p1', 0).available).toBe(false)
  })
})

describe('room failure', () => {
  it('keeps the server reason of a failed room', () => {
    const room = fold([{ type: 'ROOM_FAILED', roomId: 'r1', reason: 'TOPIC_NOT_AVAILABLE_IN_LANGUAGE' }])
    expect(room.status).toBe('FAILED')
    expect(room.failureReason).toBe('TOPIC_NOT_AVAILABLE_IN_LANGUAGE')
    expect(Room.empty('r2').failureReason).toBeNull()
  })

  it('maps reasons to the message to show', () => {
    expect(Room.failureKind('TOPIC_NOT_AVAILABLE_IN_LANGUAGE')).toBe('language')
    expect(Room.failureKind('TOPIC_UNAVAILABLE')).toBe('topic')
    expect(Room.failureKind('QUESTION_DRAW_TIMEOUT')).toBe('timeout')
    expect(Room.failureKind('QUESTION_DRAW_FAILED')).toBe('unknown')
    expect(Room.failureKind(null)).toBe('unknown')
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

describe('Matchmaking.onMatchmakingEvent', () => {
  it('goes from searching to matched', () => {
    const searching = Matchmaking.empty('m1').onMatchmakingEvent({
      type: 'SEARCHING',
      ticketId: 'm1',
      topicId: 't1',
      deadlineAt: '2026-11-11T10:00:10Z',
    })
    expect(searching.deadlineAt).toBe('2026-11-11T10:00:10Z')
    const matched = searching.onMatchmakingEvent({
      type: 'MATCHED',
      ticketId: 'm1',
      roomId: 'r1',
      opponentId: 'p2',
      vsBot: false,
      opponent: null,
    })
    expect(matched.status).toBe('MATCHED')
    expect(matched.roomId).toBe('r1')
  })
})

const resource = (overrides: Partial<RoomResponse>): RoomResponse => ({
  roomId: 'r1',
  topicId: 't1',
  origin: 'CHALLENGE',
  status: 'INVITED',
  vsBot: false,
  initiatorId: 'bob',
  opponentId: 'me',
  participantId: null,
  initiatorPresent: false,
  participantPresent: false,
  gameId: null,
  sourceGameId: null,
  createdAt: '2026-11-16T10:00:00Z',
  expiresAt: '2026-11-16T11:00:00Z',
  remindableAt: null,
  version: 1,
  ...overrides,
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
  it('adds a room once and removes it from the player list', () => {
    const list = { playerId: 'me', rooms: [resource({})], version: 1 }
    const added = onRoomsByPlayerEvent(list, {
      query: 'rooms-by-player',
      key: 'me',
      version: 2,
      type: 'Added',
      payload: { room: resource({ roomId: 'r2' }) },
    })
    expect(added.rooms.map((room) => room.roomId)).toEqual(['r1', 'r2'])
    const again = onRoomsByPlayerEvent(added, {
      query: 'rooms-by-player',
      key: 'me',
      version: 3,
      type: 'Added',
      payload: { room: resource({ roomId: 'r2', status: 'WAITING_PLAYERS' }) },
    })
    expect(again.rooms.map((room) => room.status)).toEqual(['INVITED', 'WAITING_PLAYERS'])
    expect(
      onRoomsByPlayerEvent(again, {
        query: 'rooms-by-player',
        key: 'me',
        version: 4,
        type: 'Removed',
        payload: { roomId: 'r1' },
      }).rooms,
    ).toHaveLength(1)
  })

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
