// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, fakeRealtime, fakeVisibility, renderWithJoutio } from '../../../testing/joutio.js'
import { useAction } from '../../action/use-action.js'
import { useRealtime } from '../../realtime/use-realtime.js'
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
  const connected = async (hook: () => { data: unknown }) => {
    const { http, reads } = counting()
    const fake = fakeRealtime()
    const visibility = fakeVisibility()
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        return hook()
      },
      { http, realtime: fake.realtime, visibility },
    )
    await waitFor(() => expect(result.current.data).toBeDefined())
    return { ...fake, reads, result, visibility, before: reads() }
  }

  it('se relit sur un signal qui le concerne, pas sur un autre', async () => {
    const { push, reads, before } = await connected(useShell)
    await act(async () => push('feed', { type: 'PROFILE', ids: [] }))
    expect(reads()).toBe(before)
    await act(async () => push('feed', { type: 'NOTIFICATIONS', ids: [] }))
    await waitFor(() => expect(reads()).toBe(before + 1))
  })

  it("masqué, ne se relit pas ; se relit à son retour s'il a été signalé", async () => {
    const { push, reads, before, visibility } = await connected(useShell)
    act(() => visibility.set(false))
    await act(async () => push('feed', { type: 'NOTIFICATIONS', ids: [] }))
    expect(reads()).toBe(before)
    act(() => visibility.set(true))
    await waitFor(() => expect(reads()).toBeGreaterThan(before))
  })

  it("un déclencheur à identifiant ne réagit qu'au signal de cet identifiant", async () => {
    const { push, reads, before } = await connected(() =>
      useScreen(
        '/api/screens/workshop/{topicId}',
        { path: { topicId: 't1' } },
        { triggers: [{ type: 'WORKSHOP', id: 't1' }] },
      ),
    )
    await act(async () => push('feed', { type: 'WORKSHOP', ids: ['t2'] }))
    expect(reads()).toBe(before)
    await act(async () => push('feed', { type: 'WORKSHOP', ids: ['t1'] }))
    await waitFor(() => expect(reads()).toBe(before + 1))
  })

  it('chaque connexion relit les écrans', async () => {
    const { lose, reconnect, reads, before } = await connected(useShell)
    act(lose)
    expect(reads()).toBe(before)
    act(reconnect)
    await waitFor(() => expect(reads()).toBe(before + 1))
  })

  it('un signal reçu pendant la toute première lecture la recommence', async () => {
    const answers: ((value: unknown) => void)[] = []
    const http = fakeHttp({ get: () => new Promise((resolve) => answers.push(resolve)) })
    const fake = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        return useShell()
      },
      { http, realtime: fake.realtime },
    )
    await waitFor(() => expect(answers).toHaveLength(2))
    await act(async () => fake.push('feed', { type: 'NOTIFICATIONS', ids: [] }))
    await waitFor(() => expect(answers).toHaveLength(3))
    await act(async () => answers.forEach((answer, index) => answer({ reads: index })))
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

describe('un écran lu à la fois par un observateur actif et un observateur inactif', () => {
  const connected = async (hook: () => { data: unknown }) => {
    const { http, reads } = counting()
    const fake = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        return hook()
      },
      { http, realtime: fake.realtime },
    )
    await waitFor(() => expect(result.current.data).toBeDefined())
    return { ...fake, reads, before: reads() }
  }

  it("se relit encore sur un signal, l'observateur inactif ne lui retirant pas sa lecture", async () => {
    const { push, reads, before } = await connected(() => {
      const shown = useScreen('/api/screens/shell', {}, { triggers: ['NOTIFICATIONS'] })
      useScreen('/api/screens/shell', {}, { triggers: ['NOTIFICATIONS'], enabled: false })
      return shown
    })
    await act(async () => push('feed', { type: 'NOTIFICATIONS', ids: [] }))
    await waitFor(() => expect(reads()).toBe(before + 1))
  })

  it('de même pour un écran en pages', async () => {
    const useChallenges = (enabled: boolean) =>
      useScreenPages(
        '/api/screens/challenges',
        {},
        { triggers: ['CHALLENGES'], enabled, pageOf: () => ({ last: true, pageNumber: 0 }) },
      )
    const { push, reads, before } = await connected(() => {
      const shown = useChallenges(true)
      useChallenges(false)
      return shown
    })
    await act(async () => push('feed', { type: 'CHALLENGES', ids: [] }))
    await waitFor(() => expect(reads()).toBe(before + 1))
  })
})
