// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useDefis } from '../hooks/use-rooms.js'
import { room } from './room-fixture.js'

describe('useDefis', () => {
  it('reads the list once, then follows each room by its events without reading it again', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => [room({ version: 3 })] })
    const { result } = renderWithJoutio(() => useDefis('me'), { http, realtime: realtime.transport })

    await waitFor(() => expect(result.current.data?.received.map((r) => r.roomId)).toEqual(['r1']))
    expect(realtime.subscribed('/topic/queries/room/r1')).toBe(true)

    act(() =>
      realtime.push('/topic/queries/room/r1', {
        query: 'room',
        key: 'r1',
        version: 4,
        type: 'RoomAcceptedEvent',
        payload: {
          roomId: 'r1',
          topicId: 't1',
          initiatorId: 'bob',
          opponentId: 'me',
          origin: 'CHALLENGE',
          expiresAt: '2026-11-25T10:00:00Z',
          acceptedAt: '2026-11-24T10:05:00Z',
        },
      }),
    )
    await waitFor(() => expect(result.current.data?.waiting.map((r) => r.roomId)).toEqual(['r1']))
    expect(http.get.mock.calls.map(([path]) => path)).toEqual(['/api/rooms'])
  })
})
