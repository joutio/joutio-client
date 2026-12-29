import { z } from 'zod'
import type { MessageKey } from '../../core/i18n/translate.js'
import { MAX_CLOSURE, MAX_DESCRIPTION, MAX_NAME, MAX_REJECT, MAX_REPORT_COMMENT } from './domain/limits.js'
import { isReady, type QuestionDraft } from './domain/question-draft.js'
import { tooLongTitle, type TitlesDraft } from './domain/titles.js'
import type { QuestionReportReason } from './types.js'

const key = (message: MessageKey) => ({ error: message })
const text = (max: number) => z.string().trim().max(max, key('form.tooLong'))
const required = (max: number) => text(max).min(1, key('form.required'))

/** Nom d'un sujet par langue : au moins un des deux, et un nom enregistré se remplace sans se retirer. */
export const topicNamesSchema = (saved: { fr: string; en: string }) => {
  const name = (current: string) => (current ? required(MAX_NAME) : text(MAX_NAME))
  return z
    .object({ fr: name(saved.fr), en: name(saved.en) })
    .refine(({ fr, en }) => fr !== '' || en !== '', { error: 'form.required', path: ['fr'] })
}

/** Description d'un sujet par langue, chacune facultative. */
export const topicDescriptionsSchema = z.object({ fr: text(MAX_DESCRIPTION), en: text(MAX_DESCRIPTION) })

/** Titres personnalisés par langue et par palier (`domain/titles`). */
export const topicTitlesSchema = z.custom<TitlesDraft>().superRefine((draft, context) => {
  const tooLong = tooLongTitle(draft)
  if (tooLong) context.addIssue({ code: 'custom', message: 'form.tooLong', path: [tooLong.language, tooLong.tier] })
})

/**
 * Question de l'atelier, prête à l'envoi : `isReady` de `domain/question-draft`. L'image est « choisie dans cet
 * éditeur » quand son URL diffère de celle enregistrée (`savedImageUrl`, absente pour une nouvelle question).
 */
export const questionDraftSchema = (savedImageUrl?: string) =>
  z.custom<QuestionDraft>((value) => {
    const draft = value as QuestionDraft
    return isReady(draft, draft.imageUrl !== savedImageUrl)
  }, key('form.questionIncomplete'))

/** Refus motivé d'une question en modération. */
export const rejectQuestionSchema = z.object({ reason: required(MAX_REJECT) })

/** Fermeture d'un sujet par le staff : le motif est lu par l'équipe. */
export const closeTopicSchema = z.object({ reason: required(MAX_CLOSURE) })

/** Signalement d'une question jouée : au moins un motif, commentaire facultatif. */
export const questionReportSchema = z.object({
  reasons: z
    .array(z.custom<QuestionReportReason>((value) => typeof value === 'string'))
    .min(1, key('form.reasonRequired')),
  comment: text(MAX_REPORT_COMMENT),
})
