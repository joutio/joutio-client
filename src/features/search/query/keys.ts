import { typed } from '../../../core/query/keys.js'
import type { Suggestions } from '../types.js'

export const searchKeys = {
  suggestions: (term: string, limit: number) => typed<Suggestions>()(['search', 'suggestions', { term, limit }]),
}
