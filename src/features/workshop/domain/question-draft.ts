import { QUESTION_CHOICES, type QuestionChoice } from '../../game/types.js'
import type {
  CreateQuestionRequest,
  QuestionContent,
  QuestionEditorScreen,
  QuestionLanguage,
  UpdateQuestionContentRequest,
} from '../types.js'

export type Localized = Record<QuestionLanguage, string>
const EMPTY_ANSWERS = ['', '', '', ''] as const

/**
 * Brouillon de l'éditeur de question (`creation.md` § 2) : question, quatre réponses et description de l'image (`alt`)
 * par langue ; bonne réponse et image communes.
 */
export interface QuestionDraft {
  texts: Localized
  answers: Record<QuestionLanguage, readonly string[]>
  /** Index de la bonne réponse, absent tant qu'elle n'est pas choisie. */
  correct?: number
  /** URL publique de l'image (après envoi), ou absente. */
  imageUrl?: string
  alt: Localized
}

export type TranslationStatus = 'none' | 'partial' | 'complete'

export function emptyDraft(): QuestionDraft {
  return { texts: { fr: '', en: '' }, answers: { fr: EMPTY_ANSWERS, en: EMPTY_ANSWERS }, alt: { fr: '', en: '' } }
}

const answersOf = (content: QuestionContent | undefined): readonly string[] =>
  QUESTION_CHOICES.map((choice) => content?.answers[choice] ?? '')

export function draftFromQuestion(question: QuestionEditorScreen): QuestionDraft {
  const { fr, en } = question.contents
  return {
    texts: { fr: fr?.text ?? '', en: en?.text ?? '' },
    answers: { fr: answersOf(fr), en: answersOf(en) },
    correct: QUESTION_CHOICES.indexOf(question.correctAnswer),
    imageUrl: question.imageUrl ?? undefined,
    alt: { fr: fr?.imageAlt ?? '', en: en?.imageAlt ?? '' },
  }
}

const filledCount = (values: readonly string[]) => values.filter((value) => value.trim() !== '').length

/** Anglais : rien, commencé, ou complet (question, quatre réponses et, avec une image, sa description). */
export function translationStatus(draft: QuestionDraft): TranslationStatus {
  const values = [draft.texts.en, ...draft.answers.en, ...(draft.imageUrl ? [draft.alt.en] : [])]
  const filled = filledCount(values)
  return filled === 0 ? 'none' : filled === values.length ? 'complete' : 'partial'
}

/** Français complet : question et quatre réponses. */
export const frenchFilled = (draft: QuestionDraft) =>
  draft.texts.fr.trim() !== '' && filledCount(draft.answers.fr) === 4

/**
 * Description d'image manquante : exigée en français pour une image **choisie dans cet éditeur**. Une image déjà
 * enregistrée sans description (questions antérieures, seed) ne bloque pas la modification du reste.
 */
export const missingAlt = (draft: QuestionDraft, imageChanged: boolean) =>
  Boolean(draft.imageUrl) && imageChanged && draft.alt.fr.trim() === ''

export function isReady(draft: QuestionDraft, imageChanged: boolean) {
  return (
    frenchFilled(draft) &&
    draft.correct !== undefined &&
    translationStatus(draft) !== 'partial' &&
    !missingAlt(draft, imageChanged)
  )
}

const choiceAt = (index: number): QuestionChoice => QUESTION_CHOICES[index] ?? 'A'

const languagesOf = (draft: QuestionDraft): QuestionLanguage[] =>
  translationStatus(draft) === 'complete' ? ['fr', 'en'] : ['fr']

/** Le contenu d'une langue, tel que l'envoie l'éditeur ; description `null` sans image ou vide. */
function contentOf(draft: QuestionDraft, language: QuestionLanguage): UpdateQuestionContentRequest {
  const alt = draft.alt[language].trim()
  return {
    text: draft.texts[language].trim(),
    answers: Object.fromEntries(
      QUESTION_CHOICES.map((choice, index) => [choice, (draft.answers[language][index] ?? '').trim()]),
    ),
    imageAlt: draft.imageUrl && alt !== '' ? alt : null,
  }
}

export function toCreateRequest(draft: QuestionDraft): CreateQuestionRequest {
  return {
    contents: Object.fromEntries(languagesOf(draft).map((language) => [language, contentOf(draft, language)])),
    correctAnswer: choiceAt(draft.correct ?? 0),
    imageUrl: draft.imageUrl ?? null,
  }
}

/**
 * Écritures d'une question, une par action : la création, le contenu entier d'une langue (ajoutée si absente), la
 * bonne réponse, l'image (`null` : retirée).
 */
export type QuestionOperation =
  | { kind: 'create'; request: CreateQuestionRequest }
  | { kind: 'content'; language: QuestionLanguage; request: UpdateQuestionContentRequest }
  | { kind: 'correctAnswer'; correctAnswer: QuestionChoice }
  | { kind: 'imageUrl'; imageUrl: string | null }

const sameContent = (next: UpdateQuestionContentRequest, previous: QuestionContent) =>
  previous.text === next.text &&
  QUESTION_CHOICES.every((choice) => previous.answers[choice] === next.answers[choice]) &&
  (previous.imageAlt ?? null) === next.imageAlt

/**
 * Opérations à envoyer pour passer de `original` au brouillon ; seules les langues et les champs modifiés partent.
 * Vider l'anglais d'une question déjà traduite ne la retire pas (aucune action ne retire une traduction).
 */
export function buildQuestionPlan(
  original: QuestionEditorScreen | undefined,
  draft: QuestionDraft,
): QuestionOperation[] {
  if (!original) return [{ kind: 'create', request: toCreateRequest(draft) }]
  const operations: QuestionOperation[] = []
  for (const language of languagesOf(draft)) {
    const request = contentOf(draft, language)
    const previous = original.contents[language]
    if (!previous || !sameContent(request, previous)) operations.push({ kind: 'content', language, request })
  }
  const correctAnswer = choiceAt(draft.correct ?? 0)
  if (original.correctAnswer !== correctAnswer) operations.push({ kind: 'correctAnswer', correctAnswer })
  const imageUrl = draft.imageUrl ?? null
  if ((original.imageUrl ?? null) !== imageUrl) operations.push({ kind: 'imageUrl', imageUrl })
  return operations
}
