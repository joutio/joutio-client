import type { MessageKey } from '../../../core/i18n/translate.js'
import type { ChallengeSort } from '../screens.js'

export const DEFAULT_CHALLENGE_SORT: ChallengeSort = 'EXPIRY'

/** Les tris des défis reçus, le premier par défaut. */
export const CHALLENGE_SORTS: readonly { value: ChallengeSort; label: MessageKey }[] = [
  { value: DEFAULT_CHALLENGE_SORT, label: 'challenges.sortExpiry' },
  { value: 'RECENT', label: 'challenges.sortRecent' },
]
