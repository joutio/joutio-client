// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useResultPresence, useRoomPresence } from '../presence.js'
import { useAcceptedChallenge, useDuelScreen, useMatchmakingScreen } from '../screens.js'

// La lib compile sans DOM : seule la partie de `console` que le test observe.
declare const console: { error: (...args: unknown[]) => void }

const duel = (version: number, gameId = 'g1') => ({ gameId, status: 'IN_PROGRESS', rounds: [], version })

describe('useDuelScreen', () => {
  it("garde le plus récent de l'état lu et de l'état poussé, pour ce duel seulement", async () => {
    const http = fakeHttp({ get: () => ({ gameId: 'g1', state: duel(2) }) })
    const fake = fakeRealtime()
    const errors = vi.spyOn(console, 'error')
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        return useDuelScreen('g1')
      },
      { http, realtime: fake.realtime },
    )
    act(() => fake.push('games', duel(3)))
    await waitFor(() => expect(result.current.data?.state.version).toBe(3))
    act(() => fake.push('games', duel(1)))
    act(() => fake.push('games', duel(9, 'g2')))
    expect(result.current.data?.state.version).toBe(3)
    act(() => fake.push('games', duel(4)))
    await waitFor(() => expect(result.current.data?.state.version).toBe(4))
    expect(errors).not.toHaveBeenCalled()
    errors.mockRestore()
  })
})

describe('useRoomPresence', () => {
  const render = (http = fakeHttp()) => {
    const fake = fakeRealtime()
    const sent = () => [...http.put.mock.calls.map(() => 'PUT'), ...http.delete.mock.calls.map(() => 'DELETE')]
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useRoomPresence('r1')
      },
      { http, realtime: fake.realtime },
    )
    return { ...fake, ...view, sent }
  }

  it("entre à l'ouverture et à chaque reconnexion, sort en quittant l'écran", async () => {
    const { lose, reconnect, unmount, sent } = render()
    await waitFor(() => expect(sent()).toEqual(['PUT']))
    act(lose)
    expect(sent()).toEqual(['PUT'])
    act(reconnect)
    await waitFor(() => expect(sent()).toEqual(['PUT', 'PUT']))
    unmount()
    await waitFor(() => expect(sent()).toEqual(['PUT', 'PUT', 'DELETE']))
  })

  it("n'envoie la sortie qu'une fois l'entrée terminée", async () => {
    let entered = () => {}
    const { unmount, sent } = render(fakeHttp({ put: () => new Promise<void>((resolve) => (entered = resolve)) }))
    await waitFor(() => expect(sent()).toEqual(['PUT']))
    unmount()
    await Promise.resolve()
    expect(sent()).toEqual(['PUT'])
    entered()
    await waitFor(() => expect(sent()).toEqual(['PUT', 'DELETE']))
  })

  it("rend le refus d'entrée, et réessaie", async () => {
    let full = true
    const http = fakeHttp({
      put: () => {
        if (full) throw { type: 'urn:joutio:room:alreadyFull', statusCode: 400 }
      },
    })
    const { result } = render(http)
    await waitFor(() => expect(result.current.refusal).toBe('FULL'))
    full = false
    act(() => result.current.retry())
    await waitFor(() => expect(result.current.refusal).toBeNull())
  })
})

describe('useResultPresence', () => {
  it("entre à l'ouverture et à chaque reconnexion, sort en quittant l'écran", async () => {
    const http = fakeHttp()
    const fake = fakeRealtime()
    const { unmount } = renderWithJoutio(
      () => {
        useRealtime()
        return useResultPresence('g1')
      },
      { http, realtime: fake.realtime },
    )
    await waitFor(() => expect(http.put).toHaveBeenCalledTimes(1))
    expect(http.put.mock.calls[0]?.[0]).toBe('/api/games/g1/result/presence')
    act(fake.lose)
    act(fake.reconnect)
    await waitFor(() => expect(http.put).toHaveBeenCalledTimes(2))
    expect(http.delete).not.toHaveBeenCalled()
    unmount()
    await waitFor(() => expect(http.delete).toHaveBeenCalledTimes(1))
  })
})

describe('useMatchmakingScreen', () => {
  const render = (status: string) => {
    const http = fakeHttp({ get: () => ({ matchmakingId: 'm1', state: { status } }) })
    return renderWithJoutio(() => useMatchmakingScreen('m1'), { http, strict: true })
  }

  it("quitter l'écran annule la recherche en cours, une seule fois", async () => {
    const { result, http, unmount } = render('SEARCHING')
    await waitFor(() => expect(result.current.data).toBeDefined())
    expect(http.delete).not.toHaveBeenCalled()
    unmount()
    await waitFor(() => expect(http.delete).toHaveBeenCalledOnce())
  })

  it("quitter l'écran avant le démarrage annule aussi", async () => {
    const { result, http, unmount } = render('PREPARING')
    await waitFor(() => expect(result.current.data).toBeDefined())
    unmount()
    await waitFor(() => expect(http.delete).toHaveBeenCalledOnce())
  })

  it("quitter l'écran après la recherche n'annule rien", async () => {
    const { result, http, unmount } = render('COMPLETED')
    await waitFor(() => expect(result.current.data).toBeDefined())
    unmount()
    await Promise.resolve()
    expect(http.delete).not.toHaveBeenCalled()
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
