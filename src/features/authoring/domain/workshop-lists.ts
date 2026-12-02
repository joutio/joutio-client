import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Les sujets dont le joueur est membre (`topics-by-member`), brouillons compris, avec son rôle. */
export type TopicsByMemberResponse = QueryPayload<'topics-by-member'>

/** Un sujet entre dans la liste (création, ajout, changement de rôle) ou en sort. */
export function onTopicsByMemberEvent(
  list: TopicsByMemberResponse,
  event: QueryEventOf<'topics-by-member'>,
): TopicsByMemberResponse {
  const others = list.topics.filter((topic) => topic.topicId !== event.payload.topicId)
  return event.type === 'Joined'
    ? { ...list, topics: [{ topicId: event.payload.topicId, role: event.payload.role }, ...others] }
    : { ...list, topics: others }
}

/** La file des signalements d'un sujet (`question-reports`), clé `lecteur:sujet`. */
export type QuestionReportsResponse = QueryPayload<'question-reports'>

/** Une question entre dans la file ou y change (placée en tête : signalement le plus récent), ou en sort. */
export function onQuestionReportsEvent(
  file: QuestionReportsResponse,
  event: QueryEventOf<'question-reports'>,
): QuestionReportsResponse {
  if (event.type === 'Removed') {
    return {
      ...file,
      questions: file.questions.filter((item) => item.question.questionId !== event.payload.questionId),
    }
  }
  const entry = event.payload.question
  const index = file.questions.findIndex((item) => item.question.questionId === entry.question.questionId)
  if (index < 0) return { ...file, questions: [entry, ...file.questions] }
  const newer = (entry.reports[0]?.createdAt ?? '') > (file.questions[index]?.reports[0]?.createdAt ?? '')
  const others = file.questions.filter((_, position) => position !== index)
  return {
    ...file,
    questions: newer ? [entry, ...others] : file.questions.map((item, position) => (position === index ? entry : item)),
  }
}

/** Clé de la file des signalements d'un sujet, lue par ce joueur. */
export const questionReportsKey = (viewerId: string, topicId: string) => `${viewerId}:${topicId}`
