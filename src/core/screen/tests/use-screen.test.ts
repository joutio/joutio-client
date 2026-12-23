// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, fakeVisibility, renderWithJoutio } from '../../../testing/joutio.js'
import { useAction } from '../../action/use-action.js'
import { FEED_DESTINATION, useFeed } from '../../feed/use-feed.js'
import { useScreen } from '../use-screen.js'
import { useScreenPages } from '../use-screen-pages.js'

function counting() {
  let reads = 0
  return {
    http: fakeHttp({ get: () => ({ reads: ++reads }) }),
    reads: () => reads,
  }
}

const useShell = () => useScreen('/api/screens/shell', {}, { triggers: ['NOTIFICATIONS'] })

describe('useScreen', () => {
  it('se relit sur un signal qui le concerne, pas sur un autre', async () => {
    const { http, reads } = counting()
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useFeed()
        return useShell()
      },
      { http, realtime: realtime.transport },
    )
    await waitFor(() => expect(result.current.data).toEqual({ reads: 1 }))

    act(() => realtime.push(FEED_DESTINATION, { type: 'PROFILE', ids: [] }))
    act(() => realtime.push(FEED_DESTINATION, { type: 'NOTIFICATIONS', ids: [] }))

    await waitFor(() => expect(result.current.data).toEqual({ reads: 2 }))
    expect(reads()).toBe(2)
  })

  it("masqué, ne se relit pas ; se relit à son retour s'il a été signalé", async () => {
    const { http, reads } = counting()
    const realtime = fakeRealtime()
    const visibility = fakeVisibility()
    const { result } = renderWithJoutio(
      () => {
        useFeed()
        return useShell()
      },
      { http, realtime: realtime.transport, visibility },
    )
    await waitFor(() => expect(result.current.data).toEqual({ reads: 1 }))

    act(() => visibility.set(false))
    act(() => realtime.push(FEED_DESTINATION, { type: 'NOTIFICATIONS', ids: [] }))
    await act(() => Promise.resolve())
    expect(reads()).toBe(1)

    act(() => visibility.set(true))
    await waitFor(() => expect(result.current.data).toEqual({ reads: 2 }))
  })

  it("un déclencheur à identifiant ne réagit qu'au signal de cet identifiant", async () => {
    const { http, reads } = counting()
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useFeed()
        return useScreen(
          '/api/screens/workshop/{topicId}',
          { path: { topicId: 't1' } },
          { triggers: [{ type: 'WORKSHOP', id: 't1' }] },
        )
      },
      { http, realtime: realtime.transport },
    )
    await waitFor(() => expect(result.current.data).toEqual({ reads: 1 }))

    act(() => realtime.push(FEED_DESTINATION, { type: 'WORKSHOP', ids: ['t2'] }))
    await act(() => Promise.resolve())
    expect(reads()).toBe(1)

    act(() => realtime.push(FEED_DESTINATION, { type: 'WORKSHOP', ids: ['t1'] }))
    await waitFor(() => expect(result.current.data).toEqual({ reads: 2 }))
  })

  it('la reconnexion du fil relit les écrans', async () => {
    const { http } = counting()
    const realtime = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useFeed()
        return useShell()
      },
      { http, realtime: realtime.transport },
    )
    await waitFor(() => expect(result.current.data).toEqual({ reads: 1 }))

    act(() => realtime.reconnect())

    await waitFor(() => expect(result.current.data).toEqual({ reads: 2 }))
  })

  it("n'est pas lu tant qu'il n'est pas activé", async () => {
    const { http, reads } = counting()
    renderWithJoutio(
      () => useScreen('/api/screens/players/{playerId}', { path: { playerId: '' } }, { triggers: [], enabled: false }),
      { http },
    )
    await act(() => Promise.resolve())
    expect(reads()).toBe(0)
  })
})

describe('useScreenPages', () => {
  it('lit la page suivante sur le même écran', async () => {
    const http = fakeHttp({
      get: (_path, options) => {
        const page = (options?.query as { page: number }).page
        return { notifications: { content: [page], pageNumber: page, last: page === 1 } }
      },
    })
    const { result } = renderWithJoutio(
      () =>
        useScreenPages(
          '/api/screens/notifications',
          { query: { size: 20 } },
          { triggers: ['NOTIFICATIONS'], pageOf: (screen) => screen.notifications },
        ),
      { http },
    )
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(1))

    await act(() => result.current.fetchNextPage())

    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2))
    expect(result.current.data?.pages.map((page) => page.notifications.content)).toEqual([[0], [1]])
    expect(result.current.hasNextPage).toBe(false)
    expect(http.get).toHaveBeenLastCalledWith('/api/screens/notifications', {
      query: { size: 20, page: 1 },
      signal: expect.anything(),
    })
  })
})

describe('useAction', () => {
  it("envoie l'action sans toucher aux écrans", async () => {
    const http = fakeHttp()
    const { result } = renderWithJoutio(() => useAction('put', '/api/me/followed-topics/{topicId}'), { http })

    await act(() => result.current.mutateAsync({ path: { topicId: 't1' } }))

    expect(http.put).toHaveBeenCalledWith('/api/me/followed-topics/t1', expect.anything())
    expect(http.get).not.toHaveBeenCalled()
  })
})
