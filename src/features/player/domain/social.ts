import type { MessageKey } from '../../../core/i18n/translate.js'
import type { SocialSort } from '../screens.js'

export const DEFAULT_SOCIAL_SORT: SocialSort = 'PRESENCE'

/** Les tris du Social, le premier par défaut. */
export const SOCIAL_SORTS: readonly { value: SocialSort; label: MessageKey }[] = [
  { value: DEFAULT_SOCIAL_SORT, label: 'social.sortPresence' },
  { value: 'RECENT', label: 'social.sortRecent' },
  { value: 'OLDEST', label: 'social.sortOldest' },
]
