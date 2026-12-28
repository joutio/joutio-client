// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useRoomDuel } from '../room-duel.js'

const card = (playerId: string) => ({ player: { playerId }, rating: null, country: null })

describe('useRoomDuel', () => {
  const render = (state: object) => {
    const room = { roomId: 'r1', topic: { name: 'BTS' }, players: [card('me'), card('them')], state }
    const duel = { gameId: 'g1', state: { gameId: 'g1', firstRoundAt: null, rounds: [], version: 1 } }
    const http = fakeHttp({ get: (path) => (path.includes('rooms') ? room : duel) })
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useRoomDuel('r1', 'me')
      },
      { http, realtime: fakeRealtime().realtime },
    )
    return { ...view, http }
  }

  it('entre dans le salon, puis en sort dès que la partie existe et la rend prête', async () => {
    const { result, http } = render({ status: 'GAME_CREATED', gameId: 'g1' })
    await waitFor(() => expect(result.current.ready).toBe(true))
    expect(result.current.destination).toEqual({ gameId: 'g1' })
    await waitFor(() => expect(http.delete).toHaveBeenCalledOnce())
    expect(result.current.progress).toBe(1)
  })

  it('avance d’une part par étape de préparation', async () => {
    const { result } = render({ status: 'FETCHING_QUESTIONS', gameId: null })
    await waitFor(() => expect(result.current.progress).toBe(3 / 5))
    expect(result.current.ready).toBe(false)
  })

  it('renvoie au salon sur un échec, avec le face-à-face du salon', async () => {
    const { result } = render({ status: 'FAILED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
    expect(result.current.ready).toBe(true)
    expect(result.current.faces?.opponent?.player.playerId).toBe('them')
  })

  it('renvoie au salon quand il expire, adversaire absent', async () => {
    const { result } = render({ status: 'EXPIRED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
  })
})
