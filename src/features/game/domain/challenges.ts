import type { MessageKey } from '../../../core/i18n/translate.js'
import type { ChallengeSort } from '../screens.js'
import type { ChallengesScreen } from '../types.js'

export const DEFAULT_CHALLENGE_SORT: ChallengeSort = 'EXPIRY'

/** Les tris des défis reçus, le premier par défaut. */
export const CHALLENGE_SORTS: readonly { value: ChallengeSort; label: MessageKey }[] = [
  { value: DEFAULT_CHALLENGE_SORT, label: 'challenges.sortExpiry' },
  { value: 'RECENT', label: 'challenges.sortRecent' },
]

/** L'onglet de Social où s'ouvrir : celui où quelque chose attend le joueur, sinon Joueurs. */
export const openingSection = ({ counts, challengeRooms }: Pick<ChallengesScreen, 'counts' | 'challengeRooms'>) =>
  counts.received > 0 ? 'challenges' : challengeRooms.length > 0 ? 'rooms' : 'players'
