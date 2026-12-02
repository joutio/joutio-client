// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { deferred, fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { JoutioQuery, QueryEvent, QueryValue } from '../catalog.js'
import { QUERY_NOT_FOUND, useJoutioQuery } from '../use-joutio-query.js'

interface Score {
  points: number
  reset: boolean
}
type ScoreEvent = QueryEvent<'PointsScored', { points: number }> | QueryEvent<'ScoreReset', Record<string, never>>

const score: JoutioQuery<Score, ScoreEvent> = {
  name: 'score',
  reduce: (value, event) =>
    event.type === 'PointsScored'
      ? { ...value, points: value.points + event.payload.points }
      : { points: 0, reset: true },
}

const PATH = '/api/queries/score/u1'
const TOPIC = '/topic/queries/score/u1'
const value = (version: number, points: number): QueryValue<Score> => ({
  query: 'score',
  key: 'u1',
  version,
  payload: { points, reset: false },
})
const scored = (version: number, points: number): ScoreEvent => ({
  query: 'score',
  key: 'u1',
  version,
  type: 'PointsScored',
  payload: { points },
})

describe('useJoutioQuery', () => {
  it('subscribes before reading, then applies each newer event without any read', async () => {
    const realtime = fakeRealtime()
    const http = fakeHttp({ get: () => value(3, 10) })
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), { http, realtime: realtime.transport })

    expect(realtime.subscribed(TOPIC)).toBe(true)
    await waitFor(() => expect(result.current.data).toEqual({ points: 10, reset: false }))

    act(() => realtime.push(TOPIC, scored(5, 4)))
    act(() => realtime.push(TOPIC, scored(5, 4)))
    act(() => realtime.push(TOPIC, scored(2, 100)))
    await waitFor(() => expect(result.current.data?.points).toBe(14))

    act(() => realtime.push(TOPIC, { query: 'score', key: 'u1', version: 9, type: 'ScoreReset', payload: {} }))
    await waitFor(() => expect(result.current.data).toEqual({ points: 0, reset: true }))
    expect(http.get.mock.calls.map(([path]) => path)).toEqual([PATH])
  })

  it('applies the events received during the read once the value arrives', async () => {
    const realtime = fakeRealtime()
    const read = deferred<QueryValue<Score>>()
    const http = fakeHttp({ get: () => read.promise })
    const { result } = renderWithJoutio(() => useJoutioQuery(score, 'u1'), { http, realtime: realtime.transport })

    act(() => realtime.push(TOPIC, scored(3, 5)))
    act(() => realtime.push(TOPIC, scored(4, 2)))
    await act(async () => read.resolve(value(3, 10)))

    await waitFor(() => expect(result.current.data?.points).toBe(12))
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

    act(() => realtime.push(TOPIC, { ...scored(2, 50), key: 'u2' }))
    expect(result.current.data?.points).toBe(1)

    const idle = renderWithJoutio(() => useJoutioQuery(score, undefined), { http, realtime: realtime.transport })
    expect(idle.result.current.fetchStatus).toBe('idle')
    expect(http.get).toHaveBeenCalledTimes(1)
  })
})
