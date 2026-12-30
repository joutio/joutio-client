import type { MessageKey } from '../../../core/i18n/translate.js'
import type { TopicSort } from '../screens.js'

export const DEFAULT_TOPIC_SORT: TopicSort = 'MOST_PLAYED'

/** Les tris des Sujets, le premier par défaut. */
export const TOPIC_SORTS: readonly { value: TopicSort; label: MessageKey }[] = [
  { value: DEFAULT_TOPIC_SORT, label: 'topics.sortPlayed' },
  { value: 'POPULAR', label: 'topics.sortPopular' },
  { value: 'RECENT', label: 'topics.sortRecent' },
]
