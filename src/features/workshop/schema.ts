import { z } from 'zod'
import type { MessageKey } from '../../core/i18n/translate.js'
import { MAX_DESCRIPTION, MAX_NAME, MAX_REJECT, MAX_REPORT_COMMENT } from './domain/limits.js'
import { isReady, type QuestionDraft } from './domain/question-draft.js'
import { tooLongTitle, type TitlesDraft } from './domain/titles.js'
import type { QuestionReportReason } from './types.js'

const key = (message: MessageKey) => ({ error: message })
const text = (max: number) => z.string().trim().max(max, key('form.tooLong'))
const required = (max: number) => text(max).min(1, key('form.required'))

/** Création d'un sujet : nom et univers. */
export const createTopicSchema = z.object({ name: required(MAX_NAME), category: z.string().min(1) })

/** Nom d'un sujet par langue : le français est requis, l'anglais facultatif. */
export const topicNamesSchema = z.object({ fr: required(MAX_NAME), en: text(MAX_NAME) })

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

/** Signalement d'une question jouée : au moins un motif, commentaire facultatif. */
export const questionReportSchema = z.object({
  reasons: z
    .array(z.custom<QuestionReportReason>((value) => typeof value === 'string'))
    .min(1, key('form.reasonRequired')),
  comment: text(MAX_REPORT_COMMENT),
})
