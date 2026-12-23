import type { Query } from '@tanstack/react-query'
import type { Schema } from '../api/types.js'

/** Un signal du fil personnel `/user/queue/feed` : ce qui a changé, sans données. */
export type FeedSignal = Schema<'FeedSignal'>
export type FeedType = FeedSignal['type']

/**
 * Ce qui fait relire un écran : un type de signal, quel que soit l'identifiant, ou un type pour un identifiant précis
 * (la salle affichée, le sujet ouvert).
 */
export type ScreenTrigger = FeedType | { type: FeedType; id: string }

/** Les déclencheurs d'une lecture d'écran, portés par `meta.triggers`. */
export const triggersOf = (query: Query): readonly ScreenTrigger[] =>
  (query.meta?.triggers as readonly ScreenTrigger[] | undefined) ?? []

/** Le signal concerne-t-il ce déclencheur ? */
export const triggeredBy = (trigger: ScreenTrigger, signal: FeedSignal): boolean =>
  typeof trigger === 'string'
    ? trigger === signal.type
    : trigger.type === signal.type && signal.ids.includes(trigger.id)

/** Lit une trame du fil ; `undefined` si elle est illisible. */
export function parseSignal(body: string): FeedSignal | undefined {
  try {
    const value = JSON.parse(body) as Partial<FeedSignal> | null
    return typeof value?.type === 'string' && Array.isArray(value.ids) ? (value as FeedSignal) : undefined
  } catch {
    return undefined
  }
}
