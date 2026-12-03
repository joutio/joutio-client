import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { QuestionEditorView, ReportedQuestion } from '../types.js'

/** Ce qui attend l'équipe d'un sujet (`topic-moderation`). */
export type TopicModerationResponse = QueryPayload<'topic-moderation'>

/** La modération après `event` : chaque événement porte l'état entier. */
export const onTopicModerationEvent = (
  moderation: TopicModerationResponse,
  event: QueryEventOf<'topic-moderation'>,
): TopicModerationResponse => ({
  ...moderation,
  pendingQuestions: event.payload.pendingQuestions,
  reportedQuestions: event.payload.reportedQuestions,
  suspendedQuestions: event.payload.suspendedQuestions,
})

/** Le fil des signalements d'une question (`question-report-thread`), clé `lecteur:question`. */
export type QuestionReportThreadResponse = QueryPayload<'question-report-thread'>
type QuestionReportThreadEvent = QueryEventOf<'question-report-thread'>
type OwnerReport = QuestionReportThreadResponse['reports'][number]
type ReportedPayload = Extract<QuestionReportThreadEvent, { type: 'QuestionReportedEvent' }>['payload']

const byKey = (entries: Record<string, string> | null | undefined) =>
  Object.entries(entries ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([choice, text]) => ({ choice, text }))

/** Le signalement tel que l'équipe le voit, comme `QuestionReportResponse.of` côté serveur : sans le signalant. */
const reportOf = (event: ReportedPayload): OwnerReport => ({
  reportId: event.reportId,
  reasons: [...event.reasons].sort(),
  comment: event.comment ?? null,
  language: event.language ?? null,
  snapshot: event.snapshot
    ? {
        questionText: event.snapshot.questionText ?? null,
        imageUrl: event.snapshot.imageUrl ?? null,
        answers: byKey(event.snapshot.answers),
        translations: Object.entries(event.snapshot.translations ?? {})
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([language, content]) => ({
            language: language as 'fr' | 'en',
            text: content.text,
            answers: byKey(content.answers),
          })),
        correctAnswer: event.snapshot.correctAnswer ?? null,
        language: event.snapshot.language ?? null,
        source: event.snapshot.source ?? null,
      }
    : null,
  status: 'OPEN',
  createdAt: event.reportedAt,
  reviewedAt: null,
  resolutionNote: null,
})

/** Le fil après `event` : un signalement arrive en tête, ou un signalement est clos. */
export function onQuestionReportThreadEvent(
  thread: QuestionReportThreadResponse,
  event: QuestionReportThreadEvent,
): QuestionReportThreadResponse {
  if (event.type === 'QuestionReportedEvent') {
    if (thread.reports.some((report) => report.reportId === event.payload.reportId)) return thread
    return { ...thread, reports: [reportOf(event.payload), ...thread.reports] }
  }
  const { reportId, status, reviewedAt, note } = event.payload
  return {
    ...thread,
    reports: thread.reports.map((report) =>
      report.reportId === reportId ? { ...report, status, reviewedAt, resolutionNote: note ?? null } : report,
    ),
  }
}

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
