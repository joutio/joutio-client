// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useDefis } from '../hooks/use-rooms.js'
import { room } from './room-fixture.js'

describe('useDefis', () => {
  it('reads the list once, then follows each room by its values without reading it again', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => [room({ version: 3 })] })
    const { result } = renderWithJoutio(() => useDefis('me'), { http, realtime: realtime.transport })

    await waitFor(() => expect(result.current.data?.received.map((r) => r.roomId)).toEqual(['r1']))
    expect(realtime.subscribed('/topic/queries/room/r1')).toBe(true)

    const accepted = room({ status: 'WAITING_PLAYERS', version: 4 })
    act(() => realtime.push('/topic/queries/room/r1', { query: 'room', key: 'r1', version: 4, payload: accepted }))
    await waitFor(() => expect(result.current.data?.waiting.map((r) => r.roomId)).toEqual(['r1']))
    expect(http.get.mock.calls.map(([path]) => path)).toEqual(['/api/queries/my-rooms'])
  })
})
