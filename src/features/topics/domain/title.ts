import { tierKey, translate } from '../../../core/i18n/translate.js'
import type { Language } from '../../../core/types/common.js'

/** Ce qu'il faut pour nommer un titre : son palier, le nom du sujet s'il existe encore, son titre saisi éventuel. */
export interface TitleSource {
  tier: string
  topicName?: string | null
  custom?: string | null
}

/**
 * Libellé d'un titre, dans la langue du lecteur : le titre saisi par le sujet, sinon « Palier · Sujet », le palier
 * seul quand le sujet n'existe plus. Le serveur ne compose jamais ce texte.
 */
export function titleLabel({ tier, topicName, custom }: TitleSource, language: Language): string {
  if (custom && custom.trim() !== '') return custom.trim()
  const tierText = translate(language, tierKey(tier))
  return topicName && topicName.trim() !== ''
    ? translate(language, 'workshop.tierTitle', { tier: tierText, topic: topicName })
    : tierText
}
