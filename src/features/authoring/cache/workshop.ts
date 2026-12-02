import type { QueryClient } from '@tanstack/react-query'
import { applyQuestionOperations } from '../domain/question-cache.js'
import type { QuestionOperation } from '../domain/question-draft.js'
import { authoringKeys } from '../query/keys.js'
import type { QuestionEditorView } from '../types.js'

/**
 * Les questions d'un sujet dans l'éditeur : page REST relue à l'ouverture, qui reçoit l'effet d'une commande acceptée
 * sans relecture.
 */

/** Seuil de questions approuvées sous lequel un sujet publié repasse en brouillon. */
export const MIN_APPROVED_QUESTIONS = 7

const isQuestion = (questionId: string) => (question: QuestionEditorView) => question.questionId === questionId

/** Change des champs d'une question affichée. */
export const changeQuestion = (
  client: QueryClient,
  topicId: string,
  questionId: string,
  fields: Partial<QuestionEditorView>,
) =>
  client.setQueryData(authoringKeys.questions(topicId), (questions) =>
    questions?.map((question) => (isQuestion(questionId)(question) ? { ...question, ...fields } : question)),
  )

/** Applique des opérations d'édition acceptées à une question affichée (création comprise). */
export function applyOperations(
  client: QueryClient,
  topicId: string,
  questionId: string,
  operations: readonly QuestionOperation[],
  now: string,
) {
  const key = authoringKeys.questions(topicId)
  const next = applyQuestionOperations(
    client.getQueryData(key)?.find(isQuestion(questionId)),
    questionId,
    operations,
    now,
  )
  if (!next) return
  client.setQueryData(key, (questions) =>
    questions?.some(isQuestion(questionId))
      ? questions.map((question) => (isQuestion(questionId)(question) ? next : question))
      : [next, ...(questions ?? [])],
  )
}

/** Retire une question affichée. */
export const removeQuestion = (client: QueryClient, topicId: string, questionId: string) =>
  client.setQueryData(authoringKeys.questions(topicId), (questions) =>
    questions?.filter((question) => !isQuestion(questionId)(question)),
  )
