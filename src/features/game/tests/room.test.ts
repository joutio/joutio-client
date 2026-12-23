import { describe, expect, it } from 'vitest'
import { opponentPlaceOf, reminderState, roomFailureKind, waitingDetail } from '../domain/room.js'
import type { RoomPlace, RoomScreen, RoomState } from '../types.js'

const NOW = Date.parse('2026-11-24T10:00:00Z')

const place = (playerId: string, present: boolean, remindableAt: string | null = null): RoomPlace => ({
  playerId,
  role: playerId === 'me' ? 'INITIATOR' : 'INVITEE',
  present,
  remindableAt,
})

const room = (origin: RoomScreen['origin'], places: RoomPlace[], status: RoomState['status'] = 'WAITING_PLAYERS') => ({
  origin,
  state: { status, expiresAt: '2026-11-25T10:00:00Z', places, gameId: null, failureReason: null, version: 1 },
})

describe('relance du salon', () => {
  it("se propose quand le joueur est là et l'autre absent", () => {
    expect(reminderState(room('CHALLENGE', [place('me', true), place('ada', false)]), 'me', NOW)).toEqual({
      available: true,
      cooldownEndsAt: null,
    })
  })

  it('attend la fin de la cadence', () => {
    const later = '2026-11-24T10:05:00Z'
    expect(reminderState(room('REMATCH', [place('me', true, later), place('ada', false)]), 'me', NOW)).toEqual({
      available: false,
      cooldownEndsAt: Date.parse(later),
    })
  })

  it("ne se propose ni contre le bot, ni quand l'adversaire est là, ni seul, ni après l'attente", () => {
    expect(reminderState(room('BOT', [place('me', true), place('bot', false)]), 'me', NOW).available).toBe(false)
    expect(reminderState(room('SHARED', [place('me', true)]), 'me', NOW).available).toBe(false)
    expect(reminderState(room('CHALLENGE', [place('me', true), place('ada', true)]), 'me', NOW).available).toBe(false)
    expect(
      reminderState(room('CHALLENGE', [place('me', true), place('ada', false)], 'FETCHING_PLAYERS'), 'me', NOW)
        .available,
    ).toBe(false)
  })
})

describe('salon', () => {
  it("trouve la place de l'adversaire", () => {
    expect(opponentPlaceOf(room('SHARED', [place('me', true)]).state, 'me')).toBeNull()
    expect(opponentPlaceOf(room('SHARED', [place('me', true), place('ada', false)]).state, 'me')?.playerId).toBe('ada')
  })

  it("classe le motif d'un échec", () => {
    expect(roomFailureKind('TOPIC_NOT_AVAILABLE_IN_LANGUAGE')).toBe('language')
    expect(roomFailureKind('QUESTION_DRAW_TIMEOUT')).toBe('timeout')
    expect(roomFailureKind(null)).toBe('unknown')
  })
})

describe("précision d'attente du salon", () => {
  const t = (key: string, values?: Record<string, string | number>) => (values ? `${key}:${values.name}` : key)
  const state = (places: RoomPlace[]) => room('CHALLENGE', places).state

  it("dit que les deux sont là, ou que le joueur se connecte face à l'adversaire déjà là", () => {
    expect(waitingDetail(state([place('me', true), place('ada', true)]), 'me', 'Ada', t)).toBe('room.bothHere')
    expect(waitingDetail(state([place('me', false), place('ada', true)]), 'me', 'Ada', t)).toBe('room.connecting')
  })

  it("nomme l'adversaire attendu, sinon attend un adversaire", () => {
    expect(waitingDetail(state([place('me', true), place('ada', false)]), 'me', 'Ada', t)).toBe('room.waitingFor:Ada')
    expect(waitingDetail(state([place('me', true)]), 'me', null, t)).toBe('room.waitingOpponent')
  })
})
