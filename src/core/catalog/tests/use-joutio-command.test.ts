// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { deferred, fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import type { CommandResult, JoutioCommand, JoutioQuery, QueryEvent } from '../catalog.js'
import { optimistic, useJoutioCommand } from '../use-joutio-command.js'
import { queryEntryKey, useJoutioQuery } from '../use-joutio-query.js'

interface Popularity {
  followers: number
}
type PopularityEvent = QueryEvent<'Changed', { followers: number }>

const popularity: JoutioQuery<Popularity, PopularityEvent> = {
  name: 'player-popularity',
  reduce: (_popularity, event) => ({ followers: event.payload.followers }),
}
const follow: JoutioCommand<{ userId: string }> = { name: 'follow-player' }
const TOPIC = '/topic/queries/player-popularity/u2'
const changed = (version: number, followers: number) => ({
  query: 'player-popularity',
  key: 'u2',
  version,
  type: 'Changed',
  payload: { followers },
})

function setup(post: () => unknown) {
  const realtime = fakeRealtime()
  const http = fakeHttp({
    get: () => ({ query: 'player-popularity', key: 'u2', version: 4, payload: { followers: 10 } }),
    post,
  })
  const rendered = renderWithJoutio(
    () => ({
      popularity: useJoutioQuery(popularity, 'u2'),
      follow: useJoutioCommand(follow, {
        optimistic: ({ userId }) => [
          optimistic(popularity, userId, (current) => ({ followers: current.followers + 1 })),
        ],
      }),
    }),
    { http, realtime: realtime.transport },
  )
  return { ...rendered, realtime }
}

describe('useJoutioCommand', () => {
  it('writes the change before the response, and the server event replaces it without counting it twice', async () => {
    const pending = deferred<CommandResult>()
    const { result, http, realtime } = setup(() => pending.promise)
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(10))

    act(() => result.current.follow.mutate({ userId: 'u2' }))
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(11))
    expect(http.post).toHaveBeenCalledWith('/api/commands/follow-player', { body: { userId: 'u2' } })

    // L'événement arrive avant la réponse : il porte l'état entier, qui remplace le changement optimiste.
    act(() => realtime.push(TOPIC, changed(5, 11)))
    await act(async () => pending.resolve({ id: null }))
    expect(result.current.popularity.data?.followers).toBe(11)
    expect(http.get).toHaveBeenCalledTimes(1)
  })

  it('takes the change back when the command fails', async () => {
    const pending = deferred<CommandResult>()
    const { result } = setup(() => pending.promise)
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(10))

    act(() => result.current.follow.mutate({ userId: 'u2' }))
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(11))
    await act(async () => pending.reject(new Error('blocked')))

    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(10))
  })

  it('reads the resource again on failure when it changed meanwhile, instead of overwriting the change', async () => {
    const pending = deferred<CommandResult>()
    const { result, http, realtime, client } = setup(() => pending.promise)
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(10))

    act(() => result.current.follow.mutate({ userId: 'u2' }))
    await waitFor(() => expect(result.current.popularity.data?.followers).toBe(11))
    act(() => realtime.push(TOPIC, changed(5, 12)))
    await act(async () => pending.reject(new Error('blocked')))

    await waitFor(() => expect(http.get).toHaveBeenCalledTimes(2))
    expect(client.getQueryData(queryEntryKey('player-popularity', 'u2'))).toBeDefined()
  })
})
