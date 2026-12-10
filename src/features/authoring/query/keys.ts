import { typed } from '../../../core/query/keys.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { TopicCardView } from '../../topics/types.js'
import type { QuestionEditorView, ReportDetail, ReportedQuestionResponse } from '../types.js'

/** Clés des lectures non vivantes de l'atelier (le reste vient des ressources du catalogue, `query/catalog.ts`). */
export const authoringKeys = {
  root: ['authoring'] as const,
  /** Sujets publiés au nom proche (avertissement de doublon de « Nouveau sujet »). */
  named: (query: string) => typed<SearchResponse<TopicCardView>>()(['authoring', 'named', query]),
  questions: (topicId: string | undefined) => typed<QuestionEditorView[]>()(['authoring', 'questions', topicId]),
  /** Questions signalées d'un sujet (`/api/topics/{id}/reported-questions`), lues à l'ouverture de la file. */
  reportedQuestions: (topicId: string | undefined, userId: string | undefined) =>
    typed<ReportedQuestionResponse[]>()(['authoring', 'reported-questions', topicId, userId]),
  reportDetail: (reportId: string | undefined) => typed<ReportDetail>()(['authoring', 'report', reportId]),
  mutations: {
    saveQuestion: () => ['authoring', 'question', 'save'] as const,
    contentNotice: () => ['authoring', 'content-notice'] as const,
  },
}
