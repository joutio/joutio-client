// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { useMatchmakingScreen } from '../screens.js'
import { useSearchStart } from '../search-start.js'

describe('useSearchStart', () => {
  const render = (put: () => unknown = () => undefined, status = () => 'PREPARING') => {
    const http = fakeHttp({ get: () => ({ matchmakingId: 'm1', state: { status: status() } }), put })
    let shown = false
    const view = renderWithJoutio(
      () => {
        const screen = useMatchmakingScreen('m1')
        return { screen, start: useSearchStart('m1', screen, { shown }) }
      },
      { http },
    )
    const show = () => {
      shown = true
      view.rerender()
    }
    return { ...view, http, show }
  }

  it("ne démarre qu'une fois l'écran montré, et une seule fois", async () => {
    const { result, http, show, rerender } = render()
    await waitFor(() => expect(result.current.screen.data).toBeDefined())
    expect(http.put).not.toHaveBeenCalled()
    show()
    rerender()
    await waitFor(() => expect(http.put).toHaveBeenCalledOnce())
    expect(http.put.mock.calls[0]?.[0]).toBe('/api/matchmakings/m1/search')
  })

  it('nomme le refus, et réessaie à la demande', async () => {
    let gone = true
    const { result, http, show } = render(() => {
      if (gone) throw { type: 'urn:joutio:topic:unavailable', statusCode: 400 }
    })
    await waitFor(() => expect(result.current.screen.data).toBeDefined())
    show()
    await waitFor(() => expect(result.current.start.failure).toBe('WITHDRAWN'))
    gone = false
    act(() => result.current.start.retry())
    await waitFor(() => expect(result.current.start.failure).toBeNull())
    expect(http.put).toHaveBeenCalledTimes(2)
  })

  it('une réponse perdue sur une recherche démarrée ne montre rien', async () => {
    let status = 'PREPARING'
    const { result, show } = render(
      () => {
        status = 'SEARCHING'
        throw { type: 'urn:joutio:matchmaking:notFound', statusCode: 404 }
      },
      () => status,
    )
    await waitFor(() => expect(result.current.screen.data).toBeDefined())
    show()
    await waitFor(() => expect(result.current.screen.data?.state.status).toBe('SEARCHING'))
    expect(result.current.start.failure).toBeNull()
  })
})
