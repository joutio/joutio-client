import type { HttpClient } from '../../../core/http.js'
import { sendJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import type { QuestionOperation } from '../domain/question-draft.js'
import {
  createQuestionCommand,
  resubmitQuestion,
  updateQuestionContent,
  updateQuestionCorrectAnswer,
  updateQuestionImage,
} from '../query/catalog.js'
import type { ContentNoticeRequest } from '../types.js'

/** La commande d'une opération d'édition d'une question existante. */
function sendOperation(
  http: HttpClient,
  questionId: string,
  operation: Exclude<QuestionOperation, { kind: 'create' }>,
) {
  switch (operation.kind) {
    case 'content': {
      const { language, text, answers, imageAlt } = operation.content
      return sendJoutioCommand(http, updateQuestionContent, {
        questionId,
        content: { language, text, answers, imageAlt: imageAlt ?? null },
      })
    }
    case 'correctAnswer':
      return sendJoutioCommand(http, updateQuestionCorrectAnswer, {
        questionId,
        correctAnswer: operation.correctAnswer,
      })
    case 'imageUrl':
      return sendJoutioCommand(http, updateQuestionImage, { questionId, imageUrl: operation.imageUrl })
  }
}

/**
 * Enregistre une question : création (`create-question`, id renvoyé), puis une commande par opération, dans l'ordre ;
 * une question modifiée repasse en attente si elle était rejetée (`resubmit-question`). En cas d'échec partiel,
 * l'erreur porte les opérations déjà acceptées (`completedOperations`) et l'identifiant éventuel.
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
    for (const operation of operations) {
      if (operation.kind === 'create') {
        const { contents, correctAnswer, imageUrl } = operation.payload
        const created = await sendJoutioCommand(http, createQuestionCommand, {
          topicId,
          contents: contents.map((content) => ({ ...content, imageAlt: content.imageAlt ?? null })),
          correctAnswer,
          imageUrl,
        })
        id = created.id
      } else if (id) {
        await sendOperation(http, id, operation)
      }
      completed.push(operation)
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
