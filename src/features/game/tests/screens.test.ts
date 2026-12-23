// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useAcceptedChallenge, useRoomRefusal, useRoomScreen } from '../screens.js'

const card = (playerId: string) => ({ player: { playerId }, rating: null, country: null })
const state = (version: number, players: string[]) => ({
  status: 'WAITING_PLAYERS',
  expiresAt: '2026-11-24T11:00:00Z',
  places: players.map((playerId) => ({ playerId, role: 'GUEST', present: true, remindableAt: null })),
  gameId: null,
  failureReason: null,
  version,
})

describe('useRoomScreen', () => {
  it("prend l'état poussé, et relit l'écran quand un joueur nouveau arrive", async () => {
    let reads = 0
    const http = fakeHttp({
      get: () => {
        reads += 1
        const players = reads === 1 ? ['me'] : ['me', 'ada']
        return { roomId: 'r1', players: players.map(card), state: state(reads, players) }
      },
    })
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(() => useRoomScreen('r1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(result.current.data?.players).toHaveLength(1))
    expect(realtime.subscribed('/user/queue/rooms/r1')).toBe(true)

    act(() => realtime.push('/user/queue/rooms/r1', state(5, ['me', 'ada'])))

    expect(result.current.data?.state.version).toBe(5)
    await waitFor(() => expect(result.current.data?.players).toHaveLength(2))
    expect(result.current.data?.state.version).toBe(5)
  })
})

describe('useRoomRefusal', () => {
  it('rend le refus du salon affiché, et ignore les autres', () => {
    const realtime = fakeRealtime()
    const onRefusal = vi.fn()
    renderWithJoutio(() => useRoomRefusal('r1', onRefusal), { realtime: realtime.transport })

    act(() =>
      realtime.push('/user/queue/room-presence', { roomId: 'r2', problem: { type: 'urn:joutio:room:alreadyFull' } }),
    )
    act(() =>
      realtime.push('/user/queue/room-presence', { roomId: 'r1', problem: { type: 'urn:joutio:room:alreadyFull' } }),
    )

    expect(onRefusal).toHaveBeenCalledOnce()
    expect(onRefusal).toHaveBeenCalledWith('FULL')
  })
})

describe('useAcceptedChallenge', () => {
  it("ne lit rien sans défi à suivre, puis rend le défi accepté de l'écran Défis", async () => {
    const accepted = { challengeId: 'c1', status: 'ROOM_OPENED', roomId: 'r1' }
    const http = fakeHttp({
      get: () => ({ received: { content: [], last: true, pageNumber: 0 }, accepted: [accepted] }),
    })
    let challengeId: string | null = null
    const { result, rerender } = renderWithJoutio(() => useAcceptedChallenge(challengeId), { http })
    expect(http.get).not.toHaveBeenCalled()

    challengeId = 'c1'
    rerender()

    await waitFor(() => expect(result.current).toEqual(accepted))
  })
})
