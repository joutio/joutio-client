import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { TopicCardView } from '../../topics/types.js'
import { editorQuestionOf } from '../authoring.js'
import type { EditorQuestionResponse, QuestionEditorView, ReportDetail, ReportedQuestionResponse } from '../types.js'

/** Lectures de l'atelier hors catalogue, non vivantes. */

/** Sujets publiés au nom proche (avertissement de doublon de « Nouveau sujet »). */
export async function getTopicsNamed(
  http: HttpClient,
  query: string,
  signal?: AbortSignalLike,
): Promise<SearchResponse<TopicCardView>> {
  return http.get<SearchResponse<TopicCardView>>('/api/topics', { query: { q: query, page: 0, size: 20 }, signal })
}

/** Les questions de l'atelier : toutes pour un gestionnaire, les siennes pour un rédacteur (recherche dans l'app). */
export async function getAllQuestions(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<QuestionEditorView[]> {
  const questions = await http.get<EditorQuestionResponse[]>(`/api/topics/${segment(topicId)}/questions`, { signal })
  return questions.map(editorQuestionOf)
}

/** Questions signalées du sujet (créateur et administrateurs) ; chaque fil se suit ensuite par sa requête. */
export async function getReportedQuestions(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<ReportedQuestionResponse[]> {
  return http.get<ReportedQuestionResponse[]>(`/api/topics/${segment(topicId)}/reported-questions`, { signal })
}

/** Où se trouve un signalement (lien d'une notification) : son sujet et sa question. */
export async function getReportDetail(
  http: HttpClient,
  reportId: string,
  signal?: AbortSignalLike,
): Promise<ReportDetail> {
  return http.get<ReportDetail>(`/api/question-reports/${segment(reportId)}`, { signal })
}
