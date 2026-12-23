import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import { calendarOf, nextStreakMilestone, streakHint, weekOf } from '../domain/streak.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)
// Jeudi 12 novembre 2026, midi (heure locale de l'appareil).
const NOW = new Date(2026, 10, 12, 12)
const streak = (dates: string[], currentStreak = dates.length, longestStreak = currentStreak) => ({
  days: dates.map((date) => ({ date, games: 1 })),
  currentStreak,
  longestStreak,
})

describe('weekOf', () => {
  it("marque les jours joués, aujourd'hui, les jours manqués après un premier jour joué, et l'avenir", () => {
    expect(weekOf(streak(['2026-11-10', '2026-11-11']), NOW)).toEqual([
      'future',
      'done',
      'done',
      'today',
      'future',
      'future',
      'future',
    ])
    expect(weekOf(streak(['2026-11-09', '2026-11-11']), NOW)[1]).toBe('missed')
  })
})

describe('streakHint', () => {
  it('invite à commencer, à continuer, puis rappelle le record', () => {
    expect(streakHint(streak([], 0), t, NOW)).toBe(t('streak.start'))
    expect(streakHint(streak(['2026-11-11'], 1), t, NOW)).toBe(t('streak.keep', { next: 2 }))
    expect(streakHint(streak(['2026-11-12'], 1, 9), t, NOW)).toBe(t('streak.record', { count: 9 }))
  })
})

describe('calendarOf', () => {
  it('donne le mois courant et ses jours joués', () => {
    const calendar = calendarOf(streak(['2026-11-02', '2026-11-11', '2026-10-31']), t, 'fr', NOW)
    expect(calendar).toMatchObject({ month: 'Novembre 2026', offset: 6, days: 30, today: 12, active: [2, 11] })
  })
})

describe('nextStreakMilestone', () => {
  it('donne le palier suivant', () => {
    expect(nextStreakMilestone(6)).toBe(7)
    expect(nextStreakMilestone(365)).toBeUndefined()
  })
})
