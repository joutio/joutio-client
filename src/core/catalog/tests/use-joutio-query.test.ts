// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { useQuery } from '@tanstack/react-query'
import { describe, expect, it } from 'vitest'
import { deferred, fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { JoutioQuery, QueryValue } from '../catalog.js'
import { QUERY_NOT_FOUND, useJoutioQuery } from '../use-joutio-query.js'

interface Score {
  points: number
  reset: boolean
}
const score: JoutioQuery<Score> = { name: 'score' }

const PATH = '/api/queries/score/u1'
const TOPIC = '/topic/queries/score/u1'
const value = (version: number, points: number): QueryValue<Score> => ({
  query: 'score',
  key: 'u1',
  version,
  payload: { points, reset: false },
})

describe('useJoutioQuery', () => {
  it('invalidates the dependent reads when the read after a reconnection finds a newer value', async () => {
    const realtime = fakeRealtime()
    let served = value(3, 10)
    let listReads = 0
    const watched: JoutioQuery<Score> = { ...score, invalidates: () => [{ queryKey: ['list'] }] }
    const { result } = renderWithJoutio(
      () => {
        useQuery({ queryKey: ['list'], queryFn: () => ++listReads })
        return useJoutioQuery(watched, 'u1')
      },
      { http: fakeHttp({ get: () => served }), realtime: realtime.transport },
    )
    await waitFor(() => expect(result.current.data?.points).toBe(10))
    expect(listReads).toBe(1)

    served = value(5, 14)
    act(() => realtime.reconnect())

    await waitFor(() => expect(result.current.data?.points).toBe(14))
    await waitFor(() => expect(listReads).toBe(2))
  })

  it('subscribes before reading, then takes each newer value without any read', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => value(3, 10) })
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), { http, realtime: realtime.transport })

    expect(realtime.subscribed(TOPIC)).toBe(true)
    await waitFor(() => expect(result.current.data).toEqual({ points: 10, reset: false }))

    act(() => realtime.push(TOPIC, value(5, 14)))
    act(() => realtime.push(TOPIC, value(2, 100)))
    await waitFor(() => expect(result.current.data?.points).toBe(14))

    act(() => realtime.push(TOPIC, { query: 'score', key: 'u1', version: 9, payload: null }))
    await waitFor(() => expect(result.current.data).toBeNull())
    expect(http.get.mock.calls.map(([path]) => path)).toEqual([PATH])
  })

  it('keeps a newer value pushed during the read', async () => {
    const realtime = fakeRealtime()
    const read = deferred<QueryValue<Score>>()
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), {
      http: fakeHttp({ get: () => read.promise }),
      realtime: realtime.transport,
    })

    act(() => realtime.push(TOPIC, value(8, 40)))
    await act(async () => read.resolve(value(3, 10)))

    await waitFor(() => expect(result.current.data?.points).toBe(40))
  })

  it('gives null for a resource that does not exist yet, then shows it when it is pushed', async () => {
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), {
      http: fakeHttp({ get: () => Promise.reject({ type: QUERY_NOT_FOUND }) }),
      realtime: realtime.transport,
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toBeNull()

    act(() => realtime.push(TOPIC, value(1, 3)))
    await waitFor(() => expect(result.current.data?.points).toBe(3))
  })

  it('rereads the value on reconnection only', async () => {
    const realtime = fakeRealtime()
    let points = 10
    const http = fakeHttp({ get: () => value(points, points) })
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(result.current.data?.points).toBe(10))

    points = 20
    act(() => realtime.reconnect())
    await waitFor(() => expect(result.current.data?.points).toBe(20))
    expect(http.get).toHaveBeenCalledTimes(2)
  })

  it('ignores frames of another resource and does nothing without a key', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => value(1, 1) })
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(result.current.data?.points).toBe(1))

    act(() => realtime.push(TOPIC, { ...value(2, 50), key: 'u2' }))
    expect(result.current.data?.points).toBe(1)

    const idle = renderWithJoutio(() => useJoutioQuery(score, undefined), { http, realtime: realtime.transport })
    expect(idle.result.current.fetchStatus).toBe('idle')
    expect(http.get).toHaveBeenCalledTimes(1)
  })

  it('makes the reads it touches stale on a change, never on the first value', async () => {
    const realtime = fakeRealtime()
    let reads = 0
    const http = fakeHttp({ get: (path) => (path === PATH ? value(3, 10) : { reads: ++reads }) })
    const touching: JoutioQuery<Score> = {
      ...score,
      invalidates: (key) => [{ queryKey: ['history', key] }],
    }
    const { result } = renderWithJoutio(
      () => ({
        score: useJoutioQuery(touching, 'u1'),
        history: useQuery({
          queryKey: ['history', 'u1'],
          queryFn: () => http.get('/history') as Promise<{ reads: number }>,
        }),
      }),
      { http, realtime: realtime.transport },
    )
    await waitFor(() => expect(result.current.score.data?.points).toBe(10))
    await waitFor(() => expect(result.current.history.data?.reads).toBe(1))

    act(() => realtime.push(TOPIC, value(2, 1)))
    act(() => realtime.push(TOPIC, value(4, 15)))
    await waitFor(() => expect(result.current.history.data?.reads).toBe(2))
  })
})
