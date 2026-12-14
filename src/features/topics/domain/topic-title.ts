import { tierKey, translate } from '../../../core/i18n/translate.js'
import type { Language } from '../../../core/types/common.js'
import type { MasteryTier } from '../../profile/types.js'
import type { TopicNames, TopicTitles } from '../types.js'

/** Nom d'un sujet dans la langue demandée : langue → français → anglais → premier nom renseigné. */
export function topicName(names: TopicNames | null | undefined, language: Language): string {
  if (!names) return ''
  const candidates = [names[language], names.fr, names.en, ...Object.values(names)]
  return candidates.find((name) => name !== undefined && name.trim() !== '') ?? ''
}

/** Titre saisi pour ce palier : langue du lecteur, repli français, `null` sans titre renseigné. */
export function customTitle(
  titles: TopicTitles | null | undefined,
  tier: MasteryTier,
  language: Language,
): string | null {
  const label = titles?.[language]?.[tier] ?? titles?.fr?.[tier]
  return label !== undefined && label.trim() !== '' ? label.trim() : null
}

/** Ce qu'il faut d'un sujet pour composer le libellé d'un titre. */
export interface TopicLabelSource {
  names: TopicNames
  titles?: TopicTitles | null
}

/**
 * Libellé affiché d'un titre : le titre saisi du sujet, sinon « Palier · Sujet » dans la langue du lecteur ; le palier
 * seul quand le sujet est inconnu. Le serveur ne compose jamais ce texte.
 */
export function titleLabel(
  topic: TopicLabelSource | null | undefined,
  tier: MasteryTier,
  language: Language,
): string {
  const custom = customTitle(topic?.titles, tier, language)
  if (custom !== null) return custom
  const tierText = translate(language, tierKey(tier))
  const name = topicName(topic?.names, language)
  return name === '' ? tierText : translate(language, 'workshop.tierTitle', { tier: tierText, topic: name })
}
