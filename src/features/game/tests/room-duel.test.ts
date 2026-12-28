// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useRoomDuel } from '../room-duel.js'
import type { DuelState } from '../types.js'
import { duelState, round } from './duel-fixture.js'

const card = (playerId: string) => ({ player: { playerId }, rating: null, country: null })
const loadImage = () => Promise.resolve()
const scheduled = [{ ...round(0), introAt: '2026-12-28T10:00:00Z' }]

describe('useRoomDuel', () => {
  const render = (state: object, { enter = true, inPlace = true, pending = false, game = {} as Partial<DuelState> } = {}) => {
    const room = { roomId: 'r1', topic: { name: 'BTS' }, players: [card('me'), card('them')], state: { places: [], ...state } }
    const duel = { gameId: 'g1', questionImageUrls: ['a.jpg'], state: duelState({ version: 1, ...game }) }
    const http = fakeHttp({ get: (path) => (path.includes('rooms') ? room : pending ? new Promise(() => {}) : duel) })
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useRoomDuel('r1', 'me', { enter, inPlace, loadImage })
      },
      { http, realtime: fakeRealtime().realtime },
    )
    return { ...view, http }
  }

  it('sort du salon la partie créée, puis se dit prêt une fois le face-à-face en place', async () => {
    const { result, http } = render({ status: 'COMPLETED', gameId: 'g1' })
    await waitFor(() => expect(result.current.progress).toBe(0.75))
    expect(result.current.destination).toBeNull()
    await waitFor(() => expect(http.delete).toHaveBeenCalledOnce())
    expect(http.put).toHaveBeenCalledWith(expect.stringContaining('/ready'), expect.anything())
  })

  it('ne se dit pas prêt avant que le face-à-face soit en place', async () => {
    const { result, http } = render({ status: 'COMPLETED', gameId: 'g1' }, { inPlace: false })
    await waitFor(() => expect(result.current.progress).toBe(0.5))
    expect(http.put).not.toHaveBeenCalledWith(expect.stringContaining('/ready'), expect.anything())
  })

  it('rend la partie dès que la manche 1 a son heure', async () => {
    const { result } = render({ status: 'COMPLETED', gameId: 'g1' }, { game: { ready: true, rounds: scheduled } })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: 'g1' }))
    expect(result.current.progress).toBe(1)
  })

  it('n’a pas de partie à ouvrir quand elle est annulée faute d’un joueur prêt', async () => {
    const { result } = render({ status: 'COMPLETED', gameId: 'g1' }, { game: { status: 'CANCELED', cancelReason: 'PLAYERS_NOT_READY', ready: true } })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
    expect(result.current.progress).toBe(1)
  })

  it('est à mi-chemin la partie créée, tant qu’elle n’est pas lue', async () => {
    const { result } = render({ status: 'COMPLETED', gameId: 'g1' }, { pending: true })
    await waitFor(() => expect(result.current.progress).toBe(0.5))
    expect(result.current.destination).toBeNull()
  })

  it('lit le salon sans y entrer tant que le face-à-face n’est pas fermé', async () => {
    const { result, http } = render({ status: 'WAITING_PLAYERS', gameId: null }, { enter: false })
    await waitFor(() => expect(result.current.faces).not.toBeNull())
    expect(http.put).not.toHaveBeenCalled()
  })

  it('renvoie au salon sur un échec, avec le face-à-face du salon', async () => {
    const { result } = render({ status: 'FAILED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
    // Pas de partie : l'anneau va au bout avant la réouverture.
    expect(result.current.progress).toBe(1)
    expect(result.current.faces?.opponent?.player.playerId).toBe('them')
  })

  it('renvoie au salon quand il expire, adversaire absent', async () => {
    const { result } = render({ status: 'EXPIRED', gameId: null })
    await waitFor(() => expect(result.current.destination).toEqual({ gameId: null }))
  })
})
