import { typed } from '../../../core/query/keys.js'
import type { PageResponse } from '../../../core/types/common.js'
import type { TopicCardView } from '../../topics/types.js'
import type { QuestionEditorView, ReportDetail } from '../types.js'

/** Clés des lectures non vivantes de l'atelier (le reste vient des ressources du catalogue, `query/catalog.ts`). */
export const authoringKeys = {
  root: ['authoring'] as const,
  /** Sujets publiés au nom proche (avertissement de doublon de « Nouveau sujet »). */
  named: (query: string) => typed<PageResponse<TopicCardView>>()(['authoring', 'named', query]),
  questions: (topicId: string | undefined) => typed<QuestionEditorView[]>()(['authoring', 'questions', topicId]),
  reportDetail: (reportId: string | undefined) => typed<ReportDetail>()(['authoring', 'report', reportId]),
  mutations: {
    saveQuestion: () => ['authoring', 'question', 'save'] as const,
    contentNotice: () => ['authoring', 'content-notice'] as const,
  },
}
