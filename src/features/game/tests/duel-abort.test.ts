import { describe, expect, it } from 'vitest'
import { duelAbortOf } from '../domain/duel-abort.js'

describe('duelAbortOf', () => {
  it('dit l’adversaire absent, l’annulation et le sujet indisponible', () => {
    expect(duelAbortOf({ status: 'EXPIRED', failureReason: null })).toBe('ABSENT')
    expect(duelAbortOf({ status: 'CANCELLED', failureReason: null })).toBe('CANCELLED')
    expect(duelAbortOf({ status: 'FAILED', failureReason: 'TOPIC_UNAVAILABLE' })).toBe('UNAVAILABLE')
  })

  it('tient le reste pour une préparation en échec, salon illisible compris', () => {
    expect(duelAbortOf({ status: 'FAILED', failureReason: 'GAME_CREATION_TIMEOUT' })).toBe('FAILED')
    expect(duelAbortOf({ status: 'WAITING_PLAYERS', failureReason: null })).toBe('FAILED')
    expect(duelAbortOf(undefined)).toBe('FAILED')
  })
})
