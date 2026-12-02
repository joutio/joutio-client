import type { HttpClient } from '../../../core/http.js'
import { sendJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import type { QuestionOperation } from '../domain/question-draft.js'
import { questionPatchOf } from '../domain/question-patch.js'
import { createQuestionCommand, editQuestion, resubmitQuestion } from '../query/catalog.js'
import type { ContentNoticeRequest } from '../types.js'

/**
 * Enregistre une question : création (`create-question`, id renvoyé), puis un seul correctif `edit-question` pour les
 * autres opérations ; une question modifiée repasse en attente si elle était rejetée (`resubmit-question`). En cas
 * d'échec partiel, l'erreur porte les opérations déjà acceptées (`completedOperations`) et l'identifiant éventuel.
 */
export async function saveQuestion(
  http: HttpClient,
  topicId: string,
  questionId: string | undefined,
  operations: readonly QuestionOperation[],
): Promise<string> {
  let id = questionId
  const completed: QuestionOperation[] = []
  try {
    const create = operations.find((operation) => operation.kind === 'create')
    if (create) {
      id = (await sendJoutioCommand(http, createQuestionCommand, { topicId, ...create.payload })).id
      completed.push(create)
    }
    const patch = questionPatchOf(operations)
    if (patch && id) {
      await sendJoutioCommand(http, editQuestion, { questionId: id, ...patch })
      completed.push(...operations.filter((operation) => operation.kind !== 'create'))
    }
    if (questionId && operations.length > 0) {
      await sendJoutioCommand(http, resubmitQuestion, { questionId, note: null })
    }
  } catch (cause) {
    throw Object.assign(new Error('partial question save', { cause }), {
      questionId: id,
      completedOperations: completed,
    })
  }
  return id ?? ''
}

/** Notification de contenu illicite (LCEN/DSA), avec ou sans compte : REST public, hors catalogue. */
export async function submitContentNotice(http: HttpClient, command: ContentNoticeRequest): Promise<void> {
  return http.post<void>('/api/public/content-notices', { body: command })
}
