// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, fakeVisibility, renderWithJoutio } from '../../../testing/joutio.js'
import { useSearchesScreen } from '../../game/screens.js'
import { useQuickMatch } from '../quick-match.js'
import { QUICK_MATCH_IDLE_MS, useQuickMatchPresence, type QuickMatchFound } from '../quick-match-presence.js'

const away = {
  card: null,
  visible: true,
  topic: null,
  quickMatchId: null as string | null,
  alert: { duration: 'HALF_HOUR', until: null as string | null },
}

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
    const { result, push, http } = render({ waitingPlayers: 3, quickMatch: { ...away, quickMatchId: 'q1' } })
    await waitFor(() => expect(result.current?.waiting).toBe(2))
    const reads = http.get.mock.calls.length
    act(() => push('searches', { waitingPlayers: 1 }))
    await waitFor(() => expect(result.current?.waiting).toBe(0))
    expect(http.get).toHaveBeenCalledTimes(reads)
  })

  it("ne se retire pas du compte hors de Jouer, et dit s'il est prévenu", async () => {
    const alert = { duration: 'ONE_HOUR', until: '2026-11-24T11:00:00Z' }
    const { result } = render({ waitingPlayers: 3, quickMatch: { ...away, alert } })
    await waitFor(() =>
      expect(result.current).toMatchObject({ waiting: 3, alerted: true, alertDuration: 'ONE_HOUR', visible: true }),
    )
  })
})

describe('useQuickMatchPresence', () => {
  beforeEach(() => void vi.useFakeTimers({ shouldAdvanceTime: true }))
  afterEach(() => void vi.useRealTimers())

  const render = () => {
    const served = { quickMatchId: 'q1', topic: null, opponent: null as unknown, roomId: null as string | null }
    const mine = { ...away }
    const calls: string[] = []
    const http = fakeHttp({
      get: (path) => (path.includes('shell') ? { waitingPlayers: 1, quickMatch: { ...mine } } : { ...served }),
      put: () => {
        calls.push('enter')
        return { quickMatchId: 'q1' }
      },
      delete: () => void calls.push('leave'),
    })
    const fake = fakeRealtime()
    const visibility = fakeVisibility()
    const onFound = vi.fn<(found: QuickMatchFound) => void>()
    const touches = new Set<() => void>()
    const onTouch = (listener: () => void) => {
      touches.add(listener)
      return () => void touches.delete(listener)
    }
    const props = { present: true }
    const view = renderWithJoutio(
      () => {
        useRealtime()
        useQuickMatchPresence({ present: props.present, onTouch, onFound })
      },
      { http, realtime: fake.realtime, visibility },
    )
    return {
      ...fake,
      ...view,
      served,
      mine,
      calls,
      visibility,
      onFound,
      touch: () => act(() => touches.forEach((listener) => listener())),
      present: (next: boolean) => {
        props.present = next
        view.rerender()
      },
      entered: () => waitFor(() => expect(calls).toEqual(['enter'])),
    }
  }

  it("entre avec l'écran et sort avec lui", async () => {
    const { calls, entered, unmount } = render()
    await entered()
    unmount()
    await waitFor(() => expect(calls).toEqual(['enter', 'leave']))
  })

  it("sort quand l'écran est masqué ou occupé par un adversaire, et revient ensuite", async () => {
    const { calls, entered, visibility, present } = render()
    await entered()
    act(() => visibility.set(false))
    await waitFor(() => expect(calls).toEqual(['enter', 'leave']))
    act(() => visibility.set(true))
    await waitFor(() => expect(calls).toEqual(['enter', 'leave', 'enter']))
    present(false)
    await waitFor(() => expect(calls).toEqual(['enter', 'leave', 'enter', 'leave']))
  })

  it('sort après deux minutes sans un geste, et revient au suivant', async () => {
    const { calls, entered, touch } = render()
    await entered()
    await act(() => vi.advanceTimersByTimeAsync(QUICK_MATCH_IDLE_MS - 5_000))
    touch()
    await act(() => vi.advanceTimersByTimeAsync(QUICK_MATCH_IDLE_MS - 5_000))
    expect(calls).toEqual(['enter'])
    await act(() => vi.advanceTimersByTimeAsync(6_000))
    expect(calls).toEqual(['enter', 'leave'])
    touch()
    await waitFor(() => expect(calls).toEqual(['enter', 'leave', 'enter']))
  })

  it('se redit présent à chaque reconnexion', async () => {
    const { calls, entered, lose, reconnect } = render()
    await entered()
    act(lose)
    act(reconnect)
    await waitFor(() => expect(calls).toEqual(['enter', 'enter']))
  })

  it('revient quand le joueur se rend de nouveau visible', async () => {
    const { calls, entered, mine, push } = render()
    await entered()
    const seen = (visible: boolean) => {
      mine.visible = visible
      act(() => push('feed', { type: 'QUICK_MATCHES', ids: [] }))
    }
    seen(false)
    await act(() => vi.advanceTimersByTimeAsync(500))
    expect(calls).toEqual(['enter'])
    seen(true)
    await waitFor(() => expect(calls).toEqual(['enter', 'enter']))
  })

  it("annonce une fois l'adversaire qui l'a choisi", async () => {
    const { served, push, onFound, http, entered } = render()
    await entered()
    await waitFor(() => expect(http.get.mock.calls.some(([path]) => path.includes('q1'))).toBe(true))
    expect(onFound).not.toHaveBeenCalled()
    const opponent = { player: { pseudonym: 'Lina' } }
    Object.assign(served, { opponent, roomId: 'r1' })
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
