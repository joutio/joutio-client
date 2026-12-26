import type { Translator } from '../../../core/i18n/translate.js'
import type { Language } from '../../../core/types/common.js'
import type { WorkshopTopicScreen } from '../types.js'

/** Le nom d'un sujet de l'atelier dans la langue affichée, sinon dans l'autre ; un brouillon peut n'en avoir aucun. */
export const workshopTopicName = (names: WorkshopTopicScreen['names'], language: Language, t: Translator): string =>
  names[language] || names.fr || names.en || t('workshop.untitled')

/** Ce qui manque à un brouillon pour être publié (un nom, un univers, des questions), dans les mots du joueur. */
export function missingForPublication(
  { names, category, playable }: Pick<WorkshopTopicScreen, 'names' | 'category' | 'playable'>,
  t: Translator,
): string[] {
  const questions = Math.max(0, playable.minimum - playable.count)
  return [
    ...(names.fr || names.en ? [] : [t('workshop.missingName')]),
    ...(category ? [] : [t('workshop.missingUniverse')]),
    ...(questions === 0
      ? []
      : [t(questions > 1 ? 'workshop.missingQuestions' : 'workshop.missingQuestion', { count: questions })]),
  ]
}
