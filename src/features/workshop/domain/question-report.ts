import type { MessageKey } from '../../../core/i18n/translate.js'
import type { QuestionReportReason } from '../types.js'

interface ReasonOption {
  value: QuestionReportReason
  label: MessageKey
  sub: MessageKey
}

const option = (value: QuestionReportReason): ReasonOption => ({
  value,
  label: `report.question.${value}`,
  sub: `report.question.${value}.sub`,
})

/** Les motifs proposés pour signaler une question ; sans image, ceux qui la concernent n'ont pas lieu d'être. */
export const questionReportReasons = (hasImage: boolean): readonly ReasonOption[] =>
  (hasImage ? (['ANSWERS', 'QUESTION', 'IMAGE', 'IMAGE_RIGHTS'] as const) : (['ANSWERS', 'QUESTION'] as const)).map(
    option,
  )

/** La précision demandée : ce qui aide à traiter le motif quand il est seul, sinon le cas général. */
export function questionReportDetails(reasons: readonly QuestionReportReason[]): {
  label: MessageKey
  placeholder: MessageKey
} {
  const [only, ...others] = reasons
  if (!only || others.length > 0) return { label: 'report.details', placeholder: 'report.questionHint' }
  return { label: `report.question.${only}.ask`, placeholder: `report.question.${only}.hint` }
}
