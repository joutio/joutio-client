import { describe, expect, it } from 'vitest'
import { searchSecondsLeftOf, searchSecondsOf } from '../domain/search.js'

describe('searchSecondsOf', () => {
  const state = { status: 'SEARCHING' as const, opponentId: null, roomId: null }

  it('lit la durée entre le démarrage et l’échéance', () => {
    const started = { ...state, startedAt: '2026-12-27T10:00:00Z', deadlineAt: '2026-12-27T10:00:12Z' }
    expect(searchSecondsOf(started)).toBe(12)
  })

  it('ne montre jamais plus que la durée, ni moins que zéro', () => {
    const started = { ...state, startedAt: '2026-12-27T10:00:00Z', deadlineAt: '2026-12-27T10:00:12Z' }
    const at = (instant: string) => searchSecondsLeftOf(started, Date.parse(instant))
    expect(at('2026-12-27T09:59:59Z')).toBe(12)
    expect(at('2026-12-27T10:00:05Z')).toBe(7)
    expect(at('2026-12-27T10:00:30Z')).toBe(0)
  })

  it('n’en a pas tant que la recherche n’est pas démarrée', () => {
    expect(searchSecondsOf({ ...state, status: 'PREPARING', startedAt: null, deadlineAt: null })).toBeNull()
  })
})
