import type { Schema } from '../api/types.js'

/** La dernière valeur poussée à tous : jusqu'à quand quelqu'un cherche un adversaire. */
export type SearchesSignal = Schema<'SearchesSignal'>

/** Où elle est gardée. */
export const searchingKey = ['searching'] as const
