import type { Translator } from '../../../core/i18n/translate.js'
import type { PlayerCard } from '../types.js'

/** Le nom d'un joueur : son pseudonyme, ou « Invité » pour qui joue sans compte. */
export const playerName = ({ pseudonym, guest }: Pick<PlayerCard, 'pseudonym' | 'guest'>, t: Translator) =>
  guest ? t('guest.name') : pseudonym
