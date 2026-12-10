import type { QuestionContent, QuestionEditorView } from '../types.js'
import type { QuestionOperation } from './question-draft.js'

/** Le contenu d'une langue remplacé, ou ajouté s'il manque (`Question.apply` de theme). */
const withContent = (contents: readonly QuestionContent[], content: QuestionContent) => [
  ...contents.filter((item) => item.language !== content.language),
  content,
]

/**
 * Applique exactement les champs envoyés à une question en cache (création comprise, datée de `now`) ; modifier une
 * question ne change pas sa modération dans le domaine.
 */
export function applyQuestionOperations(
  previous: QuestionEditorView | undefined,
  id: string,
  operations: readonly QuestionOperation[],
  now: string,
): QuestionEditorView | undefined {
  let question = previous
  for (const operation of operations) {
    if (operation.kind === 'create') {
      question = {
        questionId: id,
        ...operation.payload,
        status: 'PENDING',
        suspended: false,
        archived: false,
        openReportCount: 0,
        totalReportCount: 0,
        lastReportedAt: null,
        createdAt: now,
        updatedAt: null,
      }
      continue
    }
    if (!question) continue
    switch (operation.kind) {
      case 'content':
        question = { ...question, contents: withContent(question.contents, operation.content) }
        break
      case 'correctAnswer':
        question = { ...question, correctAnswer: operation.correctAnswer }
        break
      case 'imageUrl':
        question = { ...question, imageUrl: operation.imageUrl }
        break
    }
  }
  return question
}
