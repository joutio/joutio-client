import type { Schema } from '../api/types.js'

type DuelState = Schema<'DuelState'>

/** Où le dernier état poussé d'un duel est gardé. */
export const duelStateKey = (gameId: string) => ['duel-state', gameId] as const

/** Le plus récent de deux états d'un même duel : une lecture et une poussée peuvent se croiser. */
export const newestState = (one: DuelState | undefined, other: DuelState | undefined) =>
  one && other && one.version > other.version ? one : (other ?? one)
