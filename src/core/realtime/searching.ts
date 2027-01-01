import type { Schema } from '../api/types.js'

/** La dernière valeur poussée à tous : combien de joueurs attendent un adversaire. */
export type SearchesSignal = Schema<'SearchesSignal'>

/** Où elle est gardée. */
export const searchingKey = ['searching'] as const
