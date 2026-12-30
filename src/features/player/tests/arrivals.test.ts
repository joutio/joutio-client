// @vitest-environment jsdom
import { act } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useArrivalToasts } from '../arrivals.js'

const arrival = { player: { playerId: 'p1', pseudonym: 'Léa', premium: false, avatar: null }, presence: 'ONLINE' }

describe('useArrivalToasts', () => {
  it.each([
    [true, 1],
    [false, 0],
  ])("annonce l'arrivée d'un joueur suivi seulement si l'app est visible (%s)", (visible, times) => {
    const realtime = fakeRealtime()
    const toast = vi.fn()
    renderWithJoutio(() => useArrivalToasts(visible, toast), { realtime: realtime.realtime })
    act(() => realtime.push('presence', arrival))
    expect(toast).toHaveBeenCalledTimes(times)
  })
})
