import { MASTERY_TIERS, type MasteryTier } from '../../topics/types.js'
import type { TitleLanguage, TopicTitles } from '../types.js'
import { TITLE_MAX_LENGTH } from './limits.js'

/**
 * Titres thématiques par palier (`creation.md` § Titres, `titres.md`) : le créateur d'un sujet nomme librement chaque
 * palier de maîtrise, en français et en anglais. Un palier sans libellé retombe sur « Or · Sujet ». Theme refuse un
 * libellé vide ou trop long (`TopicTitle`).
 */

/** Langues de saisie des titres, dans l'ordre des onglets. */
export const TITLE_LANGUAGES: readonly TitleLanguage[] = ['fr', 'en']

export type TitlesDraft = Record<TitleLanguage, Record<MasteryTier, string>>
export type TierTitles = NonNullable<TopicTitles[TitleLanguage]>

/** Nombre de paliers qui ont au moins un titre saisi (« 3/7 personnalisés »). */
export const customizedTierCount = (titles: TopicTitles): number =>
  MASTERY_TIERS.filter((tier) => TITLE_LANGUAGES.some((language) => (titles[language]?.[tier] ?? '').trim() !== ''))
    .length

/** Brouillon de la feuille Titres : toutes les langues et tous les paliers, vides par défaut. */
export function titlesDraft(titles: TopicTitles): TitlesDraft {
  const tiers = (language: TitleLanguage) =>
    Object.fromEntries(MASTERY_TIERS.map((tier) => [tier, titles[language]?.[tier] ?? ''])) as Record<
      MasteryTier,
      string
    >
  return { fr: tiers('fr'), en: tiers('en') }
}

/** Premier titre trop long du brouillon, ou `null`. */
export function tooLongTitle(draft: TitlesDraft): { language: TitleLanguage; tier: MasteryTier } | null {
  for (const language of TITLE_LANGUAGES) {
    const tier = MASTERY_TIERS.find((candidate) => draft[language][candidate].trim().length > TITLE_MAX_LENGTH)
    if (tier) return { language, tier }
  }
  return null
}

/** Les titres d'une langue, tels que les envoie `PUT /api/topics/{topicId}/titles/{language}` : taillés, vides retirés. */
export function tierTitlesOf(draft: TitlesDraft, language: TitleLanguage): TierTitles {
  return Object.fromEntries(
    MASTERY_TIERS.map((tier) => [tier, draft[language][tier].trim()]).filter(([, label]) => label !== ''),
  )
}

/** Les langues dont le brouillon diffère des titres enregistrés : une action par langue changée. */
export function changedTitleLanguages(saved: TopicTitles, draft: TitlesDraft): TitleLanguage[] {
  const savedDraft = titlesDraft(saved)
  return TITLE_LANGUAGES.filter(
    (language) => JSON.stringify(tierTitlesOf(savedDraft, language)) !== JSON.stringify(tierTitlesOf(draft, language)),
  )
}
