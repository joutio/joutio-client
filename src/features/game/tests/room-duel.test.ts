// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useRoomDuel } from '../room-duel.js'

const card = (playerId: string) => ({ player: { playerId }, rating: null, country: null })

describe('useRoomDuel', () => {
  const render = (state: object, { enter = true, pending = false } = {}) => {
    const room = { roomId: 'r1', topic: { name: 'BTS' }, players: [card('me'), card('them')], state }
    const duel = { gameId: 'g1', state: { gameId: 'g1', rounds: [], version: 1 } }
    const http = fakeHttp({ get: (path) => (path.includes('rooms') ? room : pending ? new Promise(() => {}) : duel) })
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useRoomDuel('r1', 'me', { enter })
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

  it('est à mi-chemin la partie créée, tant qu’elle n’est pas lue', async () => {
    const { result } = render({ status: 'COMPLETED', gameId: 'g1' }, { pending: true })
    await waitFor(() => expect(result.current.progress).toBe(0.5))
    expect(result.current.ready).toBe(false)
  })

  it('lit le salon sans y entrer tant que le face-à-face n’est pas en place', async () => {
    const { result, http } = render({ status: 'WAITING_PLAYERS', gameId: null }, { enter: false })
    await waitFor(() => expect(result.current.faces).not.toBeNull())
    expect(http.put).not.toHaveBeenCalled()
  })

  it('renvoie au salon sur un échec, avec le face-à-face du salon', async () => {
    const { result } = render({ status: 'FAILED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
    expect(result.current.ready).toBe(true)
    // Pas de partie : l'anneau va au bout avant la réouverture.
    expect(result.current.progress).toBe(1)
    expect(result.current.faces?.opponent?.player.playerId).toBe('them')
  })

  it('renvoie au salon quand il expire, adversaire absent', async () => {
    const { result } = render({ status: 'EXPIRED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
  })
})
