import { readCatalog } from '../../../core/catalog/read-catalog.js'
import { cardViewOf } from '../../topics/domain/topic-card.js'
import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { TopicCardView } from '../../topics/types.js'
import { editorQuestionOf } from '../authoring.js'
import type { QuestionEditorView, ReportedQuestionResponse, EditorQuestionResponse } from '../types.js'

/** Lectures de l'atelier hors catalogue, non vivantes. */

/** Sujets publiés au nom proche (avertissement de doublon de « Nouveau sujet »). */
export async function getTopicsNamed(
  http: HttpClient,
  query: string,
  signal?: AbortSignalLike,
): Promise<SearchResponse<TopicCardView>> {
  const page = await readCatalog(http, 'topics', { q: query, page: 0, size: 20 }, signal)
  return { ...page, content: page.content.map(cardViewOf) }
}

/** Les questions de l'atelier : toutes pour un gestionnaire, les siennes pour un rédacteur (recherche dans l'app). */
export async function getAllQuestions(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<QuestionEditorView[]> {
  const questions = await readCatalog(http, 'editor-questions', { topicId }, signal)
  // Le contrat ne type pas les clés d'une table : les quatre réponses sont garanties par theme.
  return (questions as unknown as EditorQuestionResponse[]).map(editorQuestionOf)
}

/** Questions signalées du sujet (créateur et administrateurs) ; chaque fil se suit ensuite par sa requête. */
export async function getReportedQuestions(
  http: HttpClient,
  topicId: string,
  signal?: AbortSignalLike,
): Promise<ReportedQuestionResponse[]> {
  return (await readCatalog(http, 'reported-questions', { topicId }, signal)) as unknown as ReportedQuestionResponse[]
}
