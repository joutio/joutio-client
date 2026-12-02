// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { JoutioQuery, QueryEvent, QueryValue } from '../catalog.js'
import { useJoutioQueries } from '../use-joutio-queries.js'

interface Card {
  name: string
}
type CardEvent = QueryEvent<'Renamed', { name: string }> | QueryEvent<'Deleted', Record<string, never>>

const card: JoutioQuery<Card, CardEvent> = {
  name: 'card',
  reduce: (_card, event) => (event.type === 'Renamed' ? { name: event.payload.name } : null),
}

const value = (key: string, version: number, name: string): QueryValue<Card> => ({
  query: 'card',
  key,
  version,
  payload: { name },
})

describe('useJoutioQueries', () => {
  it('starts from the initial values without any read, then follows each key', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => value('b', 1, 'lu') })
    const initial = (key: string) => (key === 'a' ? value('a', 2, 'Alice') : undefined)
    const { result } = renderWithJoutio(() => useJoutioQueries(card, ['a', 'b'], { initial }), {
      http,
      realtime: realtime.transport,
    })

    expect(realtime.subscribed('/topic/queries/card/a')).toBe(true)
    expect(realtime.subscribed('/topic/queries/card/b')).toBe(true)
    await waitFor(() =>
      expect(result.current).toEqual([
        { key: 'a', data: { name: 'Alice' } },
        { key: 'b', data: { name: 'lu' } },
      ]),
    )
    expect(http.get.mock.calls.map(([path]) => path)).toEqual(['/api/queries/card/b'])

    act(() =>
      realtime.push('/topic/queries/card/a', {
        query: 'card',
        key: 'a',
        version: 3,
        type: 'Renamed',
        payload: { name: 'Alicia' },
      }),
    )
    act(() =>
      realtime.push('/topic/queries/card/b', { query: 'card', key: 'b', version: 4, type: 'Deleted', payload: {} }),
    )
    await waitFor(() =>
      expect(result.current).toEqual([
        { key: 'a', data: { name: 'Alicia' } },
        { key: 'b', data: null },
      ]),
    )
  })

  it('subscribes a new key and unsubscribes a removed one, keeping the others', async () => {
    const realtime = fakeRealtime()
    const initial = (key: string) => value(key, 1, key)
    let keys = ['a', 'b']
    const { rerender } = renderWithJoutio(() => useJoutioQueries(card, keys, { initial }), {
      http: fakeHttp(),
      realtime: realtime.transport,
    })
    keys = ['b', 'c']
    rerender()

    expect(realtime.subscribed('/topic/queries/card/a')).toBe(false)
    expect(realtime.subscribed('/topic/queries/card/b')).toBe(true)
    expect(realtime.subscribed('/topic/queries/card/c')).toBe(true)
  })
})
