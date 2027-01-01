// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { useMatchmakingScreen } from '../screens.js'
import { useSearchStop } from '../search-stop.js'

describe('useSearchStop', () => {
  const render = (before: string, after = before) => {
    let status = before
    const http = fakeHttp({
      get: () => ({ matchmakingId: 'm1', state: { status } }),
      delete: () => {
        status = after
      },
    })
    const view = renderWithJoutio(
      () => {
        const screen = useMatchmakingScreen('m1')
        return { screen, stop: useSearchStop('m1', screen) }
      },
      { http },
    )
    return { ...view, http }
  }

  it.each([
    ['annulée, la place est libre', 'SEARCHING', 'CANCELLED', true, 1],
    ['un adversaire trouvé entre-temps garde la place', 'SEARCHING', 'COMPLETED', false, 1],
    ['déjà terminée, rien à annuler', 'EXPIRED', 'EXPIRED', true, 0],
  ])('%s', async (_, before, after, free, cancels) => {
    const { result, http } = render(before, after)
    await waitFor(() => expect(result.current.screen.data).toBeDefined())
    await act(async () => expect(await result.current.stop()).toBe(free))
    expect(http.delete).toHaveBeenCalledTimes(cancels)
  })
})
