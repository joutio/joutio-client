import { typed } from '../../../core/query/keys.js'
import type { TopicCardView, TopicSort } from '../../topics/types.js'

export const homeKeys = {
  root: ['home'] as const,
  rail: (sort: TopicSort) => typed<TopicCardView[]>()(['home', 'rail', sort]),
  /** Sans les suivis exclus : un suivi ne relit pas « Pour toi », la carte suivie en sort côté client. */
  recommended: (interests: readonly string[]) => typed<TopicCardView[]>()(['home', 'recommended', [...interests]]),
}
