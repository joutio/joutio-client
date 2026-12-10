// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PartialFailure } from '../../../core/catalog/use-joutio-command.js'
import { deferred, fakeHttp, NOW, renderWithJoutio } from '../../../testing/joutio.js'
import { seedResource as seed, visibleResource as visible } from '../../../testing/resources.js'
import type { RoomResponse } from '../domain/room-resource.js'
import { useAcceptInvitation, useDeclineInvitations, useRemindRoom } from '../hooks/use-room-mutations.js'
import { participant, room as fixture } from './room-fixture.js'

const room = (roomId: string, overrides: Partial<RoomResponse> = {}) => fixture({ roomId, ...overrides })

describe('room commands', () => {
  it('accepting puts the room in waiting before the response, and back on a refusal', async () => {
    const pending = deferred<{ version: null }>()
    const { result, client, http } = renderWithJoutio(() => useAcceptInvitation(), {
      http: fakeHttp({ post: () => pending.promise }),
    })
    seed(client, 'room', 'r1', room('r1'))

    act(() => result.current.mutate({ roomId: 'r1' }))
    await waitFor(() => expect(visible<RoomResponse>(client, 'room', 'r1')?.status).toBe('WAITING_PLAYERS'))
    expect(http.post).toHaveBeenCalledWith('/api/commands/accept-room-invitation', { body: { roomId: 'r1' } })

    await act(async () => pending.reject(new Error('expired')))
    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(visible<RoomResponse>(client, 'room', 'r1')?.status).toBe('INVITED')
  })

  it('declining a batch declines the rooms at once and brings back the ones the server rejected', async () => {
    const http = fakeHttp({
      post: (_path, options) =>
        (options?.body as { roomId: string }).roomId === 'r2' ? Promise.reject(new Error('gone')) : { version: null },
    })
    const { result, client } = renderWithJoutio(() => useDeclineInvitations(), { http })
    seed(client, 'room', 'r1', room('r1'))
    seed(client, 'room', 'r2', room('r2'))

    act(() => result.current.mutate(['r1', 'r2']))
    await waitFor(() => expect(result.current.error).toBeInstanceOf(PartialFailure))
    expect((result.current.error as PartialFailure).failed).toEqual(['r2'])
    expect(visible<RoomResponse>(client, 'room', 'r1')?.status).toBe('DECLINED')
    expect(visible<RoomResponse>(client, 'room', 'r2')?.status).toBe('INVITED')
  })

  it('reminding a sent invitation pushes the next reminder 10 minutes away', async () => {
    const { result, client } = renderWithJoutio(() => useRemindRoom(), {
      http: fakeHttp({ post: () => ({ version: null }) }),
    })
    seed(
      client,
      'room',
      'r1',
      room('r1', { participants: [participant('me', 'INITIATOR'), participant('bob', 'INVITEE')] }),
    )

    act(() => result.current.mutate({ roomId: 'r1' }))
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(visible<RoomResponse>(client, 'room', 'r1')?.remindableAt).toBe(new Date(NOW + 10 * 60 * 1000).toISOString())
  })
})
