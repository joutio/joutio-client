import type { MatchmakingEvent, MatchmakingResponse } from '../domain/matchmaking-resource.js'
import type { RoomEvent, RoomResponse } from '../domain/room-resource.js'

/** Un défi de `bob` à `me`, en attente de réponse. */
export const room = (overrides: Partial<RoomResponse> = {}): RoomResponse => ({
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
  createdAt: '2026-11-24T10:00:00Z',
  expiresAt: '2026-11-24T11:00:00Z',
  remindableAt: null,
  presenceRemindedBy: null,
  presenceRemindableAt: null,
  failureReason: null,
  updatedAt: '2026-11-24T10:00:00Z',
  version: 1,
  ...overrides,
})

/** Un événement de la salle `r1`, tel que le BFF le pousse. */
export const roomEvent = <T extends RoomEvent['type']>(
  type: T,
  payload: Extract<RoomEvent, { type: T }>['payload'],
  version = 2,
): RoomEvent => ({ query: 'room', key: 'r1', version, type, payload }) as RoomEvent

/** Un ticket de `me`, en recherche. */
export const ticket = (overrides: Partial<MatchmakingResponse> = {}): MatchmakingResponse => ({
  matchmakingId: 'm1',
  playerId: 'me',
  topicId: 't1',
  rating: 1000,
  languages: ['fr'],
  opponentId: null,
  roomId: null,
  vsBot: false,
  status: 'SEARCHING',
  createdAt: '2026-11-24T10:00:00Z',
  deadlineAt: '2026-11-24T10:00:30Z',
  updatedAt: '2026-11-24T10:00:00Z',
  version: 0,
  ...overrides,
})

/** Un événement du ticket `m1`. */
export const ticketEvent = <T extends MatchmakingEvent['type']>(
  type: T,
  payload: Extract<MatchmakingEvent, { type: T }>['payload'],
  version = 1,
): MatchmakingEvent => ({ query: 'matchmaking', key: 'm1', version, type, payload }) as MatchmakingEvent
