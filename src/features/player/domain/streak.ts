import { formatDate } from '../../../core/i18n/format.js'
import type { Translator } from '../../../core/i18n/translate.js'
import { isoDay } from '../../account/domain/age.js'
import type { StreakScreen } from '../types.js'

/** Paliers de série annoncés par l'écran de déblocage (le 7e débloque Micah). */
export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100, 365] as const

/** Prochain palier strictement au-dessus de `days`, ou `undefined` au-delà du dernier. */
export const nextStreakMilestone = (days: number): number | undefined =>
  STREAK_MILESTONES.find((milestone) => milestone > days)

/** Un jour de la semaine de série. */
export type StreakDayState = 'done' | 'today' | 'future' | 'missed'

/** Lundi = 0. */
const weekday = (date: Date) => (date.getDay() + 6) % 7

const playedDays = (activity: Pick<StreakScreen, 'days' | 'currentStreak' | 'longestStreak'> | undefined) =>
  new Set((activity?.days ?? []).filter((day) => day.games > 0).map((day) => day.date))

/**
 * Semaine en cours, du lundi au dimanche. Un jour passé sans duel n'est « manqué » qu'après un premier jour joué de
 * la fenêtre : un nouveau joueur ne voit pas de croix.
 */
export function weekOf(
  activity: Pick<StreakScreen, 'days' | 'currentStreak' | 'longestStreak'> | undefined,
  now: Date,
): StreakDayState[] {
  const played = playedDays(activity)
  const first = [...played].sort()[0]
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - weekday(now))
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)
    const key = isoDay(day)
    if (played.has(key)) return 'done'
    if (key === isoDay(now)) return 'today'
    if (day > now) return 'future'
    return first && key > first ? 'missed' : 'future'
  })
}

/** Phrase sous le compteur : ce qu'il faut faire aujourd'hui, ou le record une fois la journée comptée. */
export function streakHint(
  activity: Pick<StreakScreen, 'days' | 'currentStreak' | 'longestStreak'> | undefined,
  t: Translator,
  now: Date,
) {
  const count = activity?.currentStreak ?? 0
  if (count === 0) return t('streak.start')
  if (!playedDays(activity).has(isoDay(now))) return t('streak.keep', { next: count + 1 })
  return t('streak.record', { count: activity?.longestStreak ?? count })
}

/** Calendrier du mois courant. */
export function calendarOf(
  activity: Pick<StreakScreen, 'days' | 'currentStreak' | 'longestStreak'> | undefined,
  t: Translator,
  language: string,
  now: Date,
) {
  const first = new Date(now.getFullYear(), now.getMonth(), 1)
  const prefix = isoDay(first).slice(0, 8)
  const active = [...playedDays(activity)]
    .filter((date) => date.startsWith(prefix))
    .map((date) => Number(date.slice(8)))
  const label = formatDate(first, language, { month: 'long', year: 'numeric' })
  return {
    month: label.charAt(0).toUpperCase() + label.slice(1),
    legend: t(active.length > 1 ? 'streak.activeMany' : 'streak.activeOne', { count: active.length }),
    offset: weekday(first),
    days: new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(),
    today: now.getDate(),
    active,
  }
}
