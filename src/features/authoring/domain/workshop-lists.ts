import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { QuestionEditorView, ReportedQuestion } from '../types.js'

/** Ce qui attend l'équipe d'un sujet (`topic-moderation`). */
export type TopicModerationResponse = QueryPayload<'topic-moderation'>

/** Le fil des signalements d'une question (`question-report-thread`), clé `lecteur:question`. */
export type QuestionReportThreadResponse = QueryPayload<'question-report-thread'>

/**
 * Une question de la file vue par l'équipe : ses signalements ouverts (les plus récents d'abord) et l'historique des
 * clos ; `null` sans signalement ouvert (elle sort de la file).
 */
export function reportedQuestionOf(
  question: QuestionEditorView,
  thread: QuestionReportThreadResponse | null | undefined,
): ReportedQuestion | null {
  const open = thread?.reports.filter((report) => report.status === 'OPEN') ?? []
  if (!thread || open.length === 0) return null
  const closed = thread.reports.filter((report) => report.status !== 'OPEN' && report.reviewedAt)
  const last = closed.reduce<(typeof closed)[number] | undefined>(
    (latest, report) => (!latest || (report.reviewedAt ?? '') > (latest.reviewedAt ?? '') ? report : latest),
    undefined,
  )
  return {
    question: { ...question, openReportCount: open.length, totalReportCount: thread.reports.length },
    reports: open,
    history: last
      ? { closedCount: closed.length, lastStatus: last.status, lastReviewedAt: last.reviewedAt ?? '' }
      : null,
  }
}

/** Clé du fil des signalements d'une question, lu par ce joueur. */
export const questionReportThreadKey = (viewerId: string, questionId: string) => `${viewerId}:${questionId}`
