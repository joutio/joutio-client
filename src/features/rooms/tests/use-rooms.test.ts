// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { RoomResponse } from '../domain/room-resource.js'
import { useDefis } from '../hooks/use-rooms.js'

const room = (roomId: string, overrides: Partial<RoomResponse> = {}): RoomResponse => ({
  roomId,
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
  version: 3,
  ...overrides,
})

describe('useDefis', () => {
  it('reads the list once, follows each room on its own stream, and never reads a room', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({
      get: () => ({
        query: 'rooms-by-player',
        key: 'me',
        version: 7,
        payload: { playerId: 'me', rooms: [room('r1')], version: 7 },
      }),
    })
    const { result } = renderWithJoutio(() => useDefis('me'), { http, realtime: realtime.transport })

    await waitFor(() => expect(result.current.data?.received.map((r) => r.roomId)).toEqual(['r1']))
    expect(realtime.subscribed('/topic/queries/room/r1')).toBe(true)

    act(() =>
      realtime.push('/topic/queries/room/r1', {
        query: 'room',
        key: 'r1',
        version: 4,
        payload: room('r1', { status: 'WAITING_PLAYERS', expiresAt: '2026-11-25T10:00:00Z', version: 4 }),
      }),
    )
    await waitFor(() => expect(result.current.data?.waiting.map((r) => r.roomId)).toEqual(['r1']))

    act(() =>
      realtime.push('/topic/queries/rooms-by-player/me', {
        query: 'rooms-by-player',
        key: 'me',
        version: 8,
        type: 'Added',
        payload: { room: room('r2', { initiatorId: 'me', opponentId: 'bob' }) },
      }),
    )
    await waitFor(() => expect(result.current.data?.sent.map((r) => r.roomId)).toEqual(['r2']))
    expect(http.get.mock.calls.map(([path]) => path)).toEqual(['/api/queries/rooms-by-player/me'])
  })
})
