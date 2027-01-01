// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useSearchesScreen } from '../../game/screens.js'
import { useSomeoneSearching } from '../searching.js'

const NOW = Date.parse('2026-11-24T10:00:00Z')
const in60s = new Date(NOW + 60_000).toISOString()

describe('useSomeoneSearching', () => {
  const render = (searchingUntil: string | null) => {
    const fake = fakeRealtime()
    const http = fakeHttp({ get: () => ({ searchingUntil }) })
    const view = renderWithJoutio(
      () => {
        useRealtime()
        return useSomeoneSearching()
      },
      { http, realtime: fake.realtime },
    )
    return { ...view, ...fake, http }
  }

  it('suit la coque, puis ce qui est poussé à tous, sans relire la coque', async () => {
    const { result, push, http } = render(in60s)
    await waitFor(() => expect(result.current).toBe(true))
    const reads = http.get.mock.calls.length
    act(() => push('searches', { searchingUntil: null }))
    await waitFor(() => expect(result.current).toBe(false))
    act(() => push('searches', { searchingUntil: in60s }))
    await waitFor(() => expect(result.current).toBe(true))
    expect(http.get).toHaveBeenCalledTimes(reads)
  })

  it("s'éteint seul à son heure", async () => {
    const { result } = render(new Date(NOW + 300).toISOString())
    await waitFor(() => expect(result.current).toBe(true))
    await waitFor(() => expect(result.current).toBe(false))
  })
})

describe('useSearchesScreen', () => {
  it("se relit dès qu'une recherche commence ou se termine", async () => {
    const fake = fakeRealtime()
    const http = fakeHttp({ get: () => ({ searches: [], topics: [] }) })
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
    act(() => fake.push('searches', { searchingUntil: in60s }))
    await waitFor(() => expect(http.get).toHaveBeenCalledTimes(reads + 1))
  })
})
