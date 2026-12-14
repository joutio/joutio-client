import type { MasteryTier } from '../../profile/types.js'

/** Seuils d'XP des paliers de maîtrise d'un sujet, miroir de `MasteryTier` (profile). */
export const MASTERY_THRESHOLDS: readonly (readonly [MasteryTier, number])[] = [
  ['FER', 0],
  ['BRONZE', 500],
  ['ARGENT', 1_500],
  ['OR', 4_000],
  ['PLATINE', 9_000],
  ['EMERAUDE', 21_000],
  ['DIAMANT', 45_000],
]

/** Paliers de maîtrise, du premier au dernier. */
export const MASTERY_TIERS: readonly MasteryTier[] = MASTERY_THRESHOLDS.map(([tier]) => tier)

/** Palier atteint pour une XP cumulée dans un sujet, la progression vers le suivant et l'XP qui reste. */
export function masteryOf(xp: number) {
  const index = MASTERY_THRESHOLDS.reduce((reached, [, threshold], at) => (xp >= threshold ? at : reached), 0)
  const [tier, floor] = MASTERY_THRESHOLDS[index] ?? ['FER', 0]
  const next = MASTERY_THRESHOLDS[index + 1]
  if (!next) return { tier, nextTier: null, progressPercent: 100, remainingXp: 0 }
  const span = next[1] - floor
  return {
    tier,
    nextTier: next[0],
    progressPercent: xp <= floor ? 0 : Math.min(100, Math.floor(((xp - floor) * 100) / span)),
    remainingXp: Math.max(0, next[1] - Math.max(0, xp)),
  }
}
