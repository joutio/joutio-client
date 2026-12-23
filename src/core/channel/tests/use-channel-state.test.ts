// @vitest-environment jsdom
import { act } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { newest, useChannelState } from '../use-channel-state.js'

const ROOM = '/user/queue/rooms/r1'

describe('useChannelState', () => {
  it("prend l'état poussé plus récent que celui lu", () => {
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(() => useChannelState(ROOM, { version: 2, status: 'WAITING_PLAYERS' }), {
      realtime: realtime.transport,
    })
    expect(result.current).toEqual({ version: 2, status: 'WAITING_PLAYERS' })

    act(() => realtime.push(ROOM, { version: 3, status: 'CREATING_GAME' }))

    expect(result.current).toEqual({ version: 3, status: 'CREATING_GAME' })
  })

  it('ignore un état poussé plus ancien', () => {
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(() => useChannelState(ROOM, { version: 5, status: 'GAME_CREATED' }), {
      realtime: realtime.transport,
    })

    act(() => realtime.push(ROOM, { version: 4, status: 'CREATING_GAME' }))

    expect(result.current).toEqual({ version: 5, status: 'GAME_CREATED' })
  })

  it("sans destination, ne s'abonne pas", () => {
    const realtime = fakeRealtime()
    renderWithJoutio(() => useChannelState(null, undefined), { realtime: realtime.transport })
    expect(realtime.subscribed(ROOM)).toBe(false)
  })

  it('newest départage par version', () => {
    expect(newest({ version: 1 }, undefined)).toEqual({ version: 1 })
    expect(newest(undefined, { version: 1 })).toEqual({ version: 1 })
    expect(newest({ version: 2 }, { version: 2 })).toEqual({ version: 2 })
  })
})
