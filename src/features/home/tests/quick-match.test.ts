// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, fakeVisibility, renderWithJoutio } from '../../../testing/joutio.js'
import { useSearchesScreen } from '../../game/screens.js'
import { useQuickMatch } from '../quick-match.js'
import { QUICK_MATCH_IDLE_MS, useQuickMatchHost, type QuickMatchFound } from '../quick-match-host.js'

const none = { card: null, quickMatchId: null, topic: null, availability: null as string | null }
const open = { ...none, quickMatchId: 'q1', availability: 'PRESENT' as string | null }

describe('useQuickMatch', () => {
  const render = (shell: unknown) => {
    const fake = fakeRealtime()
    const http = fakeHttp({ get: () => shell })
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useQuickMatch()
      },
      { http, realtime: fake.realtime },
    )
    return { ...view, ...fake, http }
  }

  it('compte les autres, puis suit ce qui est poussé à tous, sans relire la coque', async () => {
    const { result, push, http } = render({ waitingPlayers: 3, quickMatch: open })
    await waitFor(() => expect(result.current).toMatchObject({ ready: true, waiting: 2 }))
    const reads = http.get.mock.calls.length
    act(() => push('searches', { waitingPlayers: 1 }))
    await waitFor(() => expect(result.current?.waiting).toBe(0))
    expect(http.get).toHaveBeenCalledTimes(reads)
  })

  it("ne se retire pas du compte quand il n'y est pas", async () => {
    const { result } = render({ waitingPlayers: 3, quickMatch: { ...open, availability: 'BUSY' } })
    await waitFor(() => expect(result.current?.waiting).toBe(3))
  })
})

describe('useQuickMatchHost', () => {
  beforeEach(() => void vi.useFakeTimers({ shouldAdvanceTime: true }))
  afterEach(() => void vi.useRealTimers())

  const render = (quickMatch = open) => {
    const served = {
      quickMatch,
      screen: { quickMatchId: 'q1', topic: null, opponent: null as unknown, roomId: null as string | null },
    }
    const http = fakeHttp({
      get: (path) => (path.includes('shell') ? { waitingPlayers: 1, quickMatch: served.quickMatch } : served.screen),
    })
    const fake = fakeRealtime()
    const visibility = fakeVisibility()
    const onFound = vi.fn<(found: QuickMatchFound) => void>()
    const touches = new Set<() => void>()
    const onTouch = (listener: () => void) => {
      touches.add(listener)
      return () => void touches.delete(listener)
    }
    const props = { busy: false }
    const view = renderWithJoutio(
      () => {
        useRealtime()
        useQuickMatchHost({ opened: null, busy: props.busy, onTouch, onFound })
        return useQuickMatch()
      },
      { http, realtime: fake.realtime, visibility },
    )
    return {
      ...fake,
      http,
      served,
      visibility,
      onFound,
      touch: () => act(() => touches.forEach((listener) => listener())),
      busy: (next: boolean) => {
        props.busy = next
        view.rerender()
      },
      /** Ce que le serveur croit, appris par la coque. */
      serve: (availability: string) => {
        served.quickMatch = { ...served.quickMatch, availability }
        act(() => fake.push('feed', { type: 'QUICK_MATCHES', ids: ['q1'] }))
        return waitFor(() => expect(view.result.current?.availability).toBe(availability))
      },
      told: () =>
        http.put.mock.calls.map(([, options]) => (options as { body: { availability: string } }).body.availability),
      known: () => waitFor(() => expect(view.result.current).toBeDefined()),
    }
  }

  it('dit occupé puis présent, et rien tant que rien ne change', async () => {
    const { busy, known, told } = render()
    await known()
    expect(told()).toEqual([])
    busy(true)
    await waitFor(() => expect(told()).toEqual(['BUSY']))
    busy(false)
  })

  it("devient absent quand l'app est quittée, sans fermer la partie rapide", async () => {
    const { http, visibility, known, told } = render()
    await known()
    act(() => visibility.set(false))
    await waitFor(() => expect(told()).toEqual(['AWAY']))
    expect(http.delete).not.toHaveBeenCalled()
  })

  it('devient absent après deux minutes sans un geste, et présent au suivant', async () => {
    const { touch, known, told, serve } = render()
    await known()
    await act(() => vi.advanceTimersByTimeAsync(QUICK_MATCH_IDLE_MS - 5_000))
    touch()
    await act(() => vi.advanceTimersByTimeAsync(QUICK_MATCH_IDLE_MS - 5_000))
    expect(told()).toEqual([])
    await act(() => vi.advanceTimersByTimeAsync(6_000))
    expect(told()).toEqual(['AWAY'])
    await serve('AWAY')
    touch()
    await waitFor(() => expect(told()).toEqual(['AWAY', 'PRESENT']))
  })

  it('se redit présent quand le serveur le croit absent, mais laisse un autre appareil le dire occupé', async () => {
    const { serve, known, told } = render()
    await known()
    await serve('BUSY')
    expect(told()).toEqual([])
    await serve('AWAY')
    await waitFor(() => expect(told()).toEqual(['PRESENT']))
  })

  it("annonce une fois l'adversaire qui l'a rejoint", async () => {
    const { served, push, onFound, http, known } = render()
    await known()
    await waitFor(() => expect(http.get.mock.calls.some(([path]) => path.includes('q1'))).toBe(true))
    expect(onFound).not.toHaveBeenCalled()
    const opponent = { player: { pseudonym: 'Lina' } }
    served.screen = { ...served.screen, opponent, roomId: 'r1' }
    act(() => push('feed', { type: 'QUICK_MATCHES', ids: ['q1'] }))
    await waitFor(() => expect(onFound).toHaveBeenCalledWith({ roomId: 'r1', topic: null, opponent }))
    act(() => push('feed', { type: 'QUICK_MATCHES', ids: ['q1'] }))
    await act(() => vi.advanceTimersByTimeAsync(500))
    expect(onFound).toHaveBeenCalledTimes(1)
  })
})

describe('useSearchesScreen', () => {
  it("se relit dès qu'un joueur attend ou n'attend plus", async () => {
    const fake = fakeRealtime()
    const http = fakeHttp({ get: () => ({ searches: [], quickMatches: [] }) })
    renderWithJoutio(
      () => {
        useRealtime()
        return useSearchesScreen()
      },
      { http, realtime: fake.realtime },
    )
    await waitFor(() => expect(http.get).toHaveBeenCalled())
    const reads = http.get.mock.calls.length
    act(() => fake.push('feed', { type: 'MATCHMAKINGS', ids: ['m1'] }))
    expect(http.get).toHaveBeenCalledTimes(reads)
    act(() => fake.push('searches', { waitingPlayers: 1 }))
    await waitFor(() => expect(http.get).toHaveBeenCalledTimes(reads + 1))
  })
})
