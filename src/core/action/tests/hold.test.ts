// @vitest-environment jsdom
import { act } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useRealtime } from '../../realtime/use-realtime.js'
import { useScreen } from '../../screen/use-screen.js'
import { MIN_PENDING_MS } from '../hold.js'
import { useAction } from '../use-action.js'
import { useCommand } from '../use-command.js'

const useFollow = () => useAction('put', '/api/me/followed-topics/{topicId}')
const params = { path: { topicId: 't1' } }
const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe("durée minimale d'une action", () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it("garde l'attente jusqu'à la durée minimale quand le serveur répond tout de suite", async () => {
    const done = vi.fn()
    const { result } = renderWithJoutio(useFollow)
    await act(async () => result.current.mutate(params, { onSuccess: done }))
    await advance(MIN_PENDING_MS - 10)
    expect(result.current.isPending).toBe(true)
    expect(done).not.toHaveBeenCalled()
    await advance(60)
    expect(result.current.isPending).toBe(false)
    expect(done).toHaveBeenCalledOnce()
  })

  it('tient aussi un refus', async () => {
    const http = fakeHttp({
      put: () => {
        throw new Error('refus')
      },
    })
    const { result } = renderWithJoutio(useFollow, { http })
    await act(async () => result.current.mutate(params))
    await advance(MIN_PENDING_MS - 10)
    expect(result.current.isPending).toBe(true)
    await advance(20)
    expect(result.current.isError).toBe(true)
  })

  it("n'applique la suite d'une commande qu'après la durée minimale, encore en attente", async () => {
    const apply = vi.fn()
    const { result } = renderWithJoutio(() => useCommand(async () => 'admis', { onSuccess: apply }))
    await act(async () => result.current.mutate())
    await advance(MIN_PENDING_MS - 10)
    expect(apply).not.toHaveBeenCalled()
    expect(result.current.isPending).toBe(true)
    await advance(60)
    expect(apply).toHaveBeenCalledOnce()
    expect(result.current.isSuccess).toBe(true)
  })

  it('ne retient pas une action immédiate', async () => {
    const { result } = renderWithJoutio(() => useAction('put', '/api/games/{gameId}/forfeit', { immediate: true }))
    await act(async () => result.current.mutate({ path: { gameId: 'g1' } }))
    await advance(1)
    expect(result.current.isSuccess).toBe(true)
  })

  it("n'ajoute pas d'attente à l'étape suivante d'un même geste", async () => {
    const { result } = renderWithJoutio(useFollow)
    let finished = false
    await act(async () => {
      void result.current
        .mutateAsync(params)
        .then(() => result.current.mutateAsync(params))
        .then(() => (finished = true))
    })
    await advance(MIN_PENDING_MS + 100)
    expect(finished).toBe(true)
  })

  it("relit l'écran après la durée minimale et ne rend l'action qu'une fois l'écran arrivé", async () => {
    const server = fakeRealtime()
    let answer = () => {}
    const http = fakeHttp({ get: () => ({}) })
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        useScreen('/api/screens/topics/{topicId}', params, { triggers: ['FOLLOWED_TOPICS'] })
        return useFollow()
      },
      { http, realtime: server.realtime },
    )
    await advance(50)
    const reads = http.get.mock.calls.length
    http.get.mockImplementation(() => new Promise<object>((resolve) => (answer = () => resolve({}))))
    await act(async () => result.current.mutate(params))
    await act(async () => server.push('feed', { type: 'FOLLOWED_TOPICS', ids: ['t1'] }))
    await advance(MIN_PENDING_MS - 10)
    expect(http.get).toHaveBeenCalledTimes(reads)
    await advance(100)
    expect(http.get).toHaveBeenCalledTimes(reads + 1)
    expect(result.current.isPending).toBe(true)
    await act(async () => answer())
    await advance(50)
    expect(result.current.isPending).toBe(false)
  })
})
