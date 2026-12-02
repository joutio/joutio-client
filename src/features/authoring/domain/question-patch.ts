import type { CommandBody } from '../../../core/catalog/catalog.js'
import type { QuestionAnswer } from '../types.js'
import type { QuestionOperation } from './question-draft.js'

/** Correctif d'une question (`edit-question`), sans son id. */
export type QuestionPatch = Omit<CommandBody<'edit-question'>, 'questionId'>
type ContentPatch = { text: string | null; answers: Record<string, string> | null; imageAlt: string | null }

const answersOf = (answers: readonly QuestionAnswer[]) =>
  Object.fromEntries(answers.map((answer) => [answer.choice, answer.text]))

/**
 * Le correctif qui porte les opérations d'édition (hors création), `null` s'il n'y a rien à envoyer. Un champ absent
 * reste inchangé ; une image ou une description retirée part en chaîne vide.
 */
export function questionPatchOf(operations: readonly QuestionOperation[]): QuestionPatch | null {
  const contents: Record<string, ContentPatch> = {}
  const content = (language: string) => (contents[language] ??= { text: null, answers: null, imageAlt: null })
  let correctAnswer: QuestionPatch['correctAnswer'] = null
  let imageUrl: string | null = null
  let changed = false
  for (const operation of operations) {
    switch (operation.kind) {
      case 'create':
        continue
      case 'translation':
        Object.assign(content(operation.language), {
          text: operation.text,
          answers: answersOf(operation.answers),
          imageAlt: operation.imageAlt ?? '',
        })
        break
      case 'text':
        content(operation.language).text = operation.text
        break
      case 'answers':
        content(operation.language).answers = answersOf(operation.answers)
        break
      case 'imageAlt':
        content(operation.language).imageAlt = operation.imageAlt ?? ''
        break
      case 'correctAnswer':
        correctAnswer = operation.correctAnswer
        break
      case 'imageUrl':
        imageUrl = operation.imageUrl ?? ''
        break
    }
    changed = true
  }
  return changed ? { contents, correctAnswer, imageUrl } : null
}
