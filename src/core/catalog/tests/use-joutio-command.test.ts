// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { deferred, fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { CommandResult, JoutioCommand, JoutioQuery, QueryEvent } from '../catalog.js'
import { optimistic, useJoutioCommand } from '../use-joutio-command.js'
import { useJoutioQuery } from '../use-joutio-query.js'

interface Room {
  status: 'INVITED' | 'WAITING_PLAYERS'
}
type RoomEvent = QueryEvent<'Accepted', Record<string, never>>

const room: JoutioQuery<Room, RoomEvent> = { name: 'room', reduce: () => ({ status: 'WAITING_PLAYERS' }) }
const accept: JoutioCommand<{ roomId: string }> = { name: 'accept-room-invitation' }
const TOPIC = '/topic/queries/room/r1'

function setup(post: () => unknown) {
  const realtime = fakeRealtime()
  const http = fakeHttp({
    get: () => ({ query: 'room', key: 'r1', version: 4, payload: { status: 'INVITED' } }),
    post,
  })
  const rendered = renderWithJoutio(
    () => ({
      room: useJoutioQuery(room, 'r1'),
      accept: useJoutioCommand(accept, {
        optimistic: ({ roomId }) => [optimistic(room, roomId, (): Room => ({ status: 'WAITING_PLAYERS' }))],
      }),
    }),
    { http, realtime: realtime.transport },
  )
  return { ...rendered, realtime }
}

describe('useJoutioCommand', () => {
  it('sends the body and shows the change before the response, then drops it once the version is reached', async () => {
    const pending = deferred<CommandResult>()
    const { result, http, realtime } = setup(() => pending.promise)
    await waitFor(() => expect(result.current.room.data?.status).toBe('INVITED'))

    act(() => result.current.accept.mutate({ roomId: 'r1' }))
    await waitFor(() => expect(result.current.room.data?.status).toBe('WAITING_PLAYERS'))
    expect(http.post).toHaveBeenCalledWith('/api/commands/accept-room-invitation', { body: { roomId: 'r1' } })

    await act(async () => pending.resolve({ id: null, version: 6 }))
    act(() => realtime.push(TOPIC, { query: 'room', key: 'r1', version: 5, type: 'Accepted', payload: {} }))
    expect(result.current.room.data?.status).toBe('WAITING_PLAYERS')
    expect(http.get).toHaveBeenCalledTimes(1)
  })

  it('removes the change when the command fails, showing the server value as it is', async () => {
    const pending = deferred<CommandResult>()
    const { result } = setup(() => pending.promise)
    await waitFor(() => expect(result.current.room.data?.status).toBe('INVITED'))

    act(() => result.current.accept.mutate({ roomId: 'r1' }))
    await waitFor(() => expect(result.current.room.data?.status).toBe('WAITING_PLAYERS'))
    await act(async () => pending.reject(new Error('expired')))

    await waitFor(() => expect(result.current.room.data?.status).toBe('INVITED'))
  })

  it('without a version, keeps the change until the first newer server value', async () => {
    const { result, client, realtime } = setup(() => ({ version: null }))
    await waitFor(() => expect(result.current.room.data?.status).toBe('INVITED'))

    act(() => result.current.accept.mutate({ roomId: 'r1' }))
    await waitFor(() => expect(result.current.accept.isSuccess).toBe(true))
    expect(result.current.room.data?.status).toBe('WAITING_PLAYERS')

    act(() => realtime.push(TOPIC, { query: 'room', key: 'r1', version: 5, payload: { status: 'INVITED' } }))
    await waitFor(() => expect(result.current.room.data?.status).toBe('INVITED'))
    expect(client.getQueryData<{ patches: unknown[] }>(['joutio-query', 'room', 'r1'])?.patches).toEqual([])
  })
})
