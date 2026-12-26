import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import { countdownOf, forfeitSecondsOf } from '../domain/countdown.js'

const t = translate.bind(null, 'fr')
const now = Date.parse('2026-11-12T12:00:00Z')

describe('countdownOf', () => {
  it('reads hours and minutes beyond an hour, minutes and seconds below', () => {
    expect(countdownOf('2026-11-12T14:05:00Z', now, t)).toBe('2 h 05')
    expect(countdownOf('2026-11-12T12:01:09Z', now, t)).toBe('1:09')
    expect(countdownOf('2026-11-12T11:00:00Z', now, t)).toBe('0:00')
    expect(countdownOf(null, now, t)).toBeNull()
  })
})

describe('forfeitSecondsOf', () => {
  it('counts the seconds left before the forfeit, only while the opponent is disconnected', () => {
    expect(forfeitSecondsOf('2026-11-12T12:00:10Z', now)).toBe(10)
    expect(forfeitSecondsOf('2026-11-12T12:00:00.400Z', now)).toBe(1)
    expect(forfeitSecondsOf('2026-11-12T11:59:59Z', now)).toBe(0)
    expect(forfeitSecondsOf(null, now)).toBeNull()
  })
})
