import { describe, expect, it } from 'vitest'
import { buildQuestionPlan, draftFromQuestion, emptyDraft, isReady, toCreateRequest } from '../domain/question-draft.js'
import type { QuestionEditorScreen } from '../types.js'

const answers = { A: 'Paris', B: 'Lyon', C: 'Lille', D: 'Nice' }

const saved: QuestionEditorScreen = {
  questionId: 'q',
  contents: { fr: { language: 'fr', text: 'Quelle ville ?', answers, imageAlt: 'La tour Eiffel' } },
  correctAnswer: 'A',
  imageUrl: 'https://img/x.webp',
  status: 'APPROVED',
  rejectionReason: null,
  suspensionReason: null,
  actions: ['EDIT'],
  frozen: false,
}

const savedContent = { text: 'Quelle ville ?', answers, imageAlt: 'La tour Eiffel' }

describe('brouillon de question', () => {
  it("envoie la description de l'image avec le contenu de chaque langue", () => {
    const draft = {
      ...emptyDraft(),
      texts: { fr: 'Quelle ville ?', en: '' },
      answers: { fr: ['Paris', 'Lyon', 'Lille', 'Nice'], en: ['', '', '', ''] },
      correct: 0,
      imageUrl: 'https://img/x.webp',
      alt: { fr: ' La tour Eiffel ', en: '' },
    }
    expect(toCreateRequest(draft)).toEqual({
      contents: { fr: savedContent },
      correctAnswer: 'A',
      imageUrl: 'https://img/x.webp',
    })
    expect(toCreateRequest({ ...draft, imageUrl: undefined }).contents.fr?.imageAlt).toBeNull()
  })

  it("relit la question enregistrée et n'envoie que ce qui change", () => {
    const draft = draftFromQuestion(saved)
    expect(draft.alt.fr).toBe('La tour Eiffel')
    expect(buildQuestionPlan(saved, draft)).toEqual([])
    expect(buildQuestionPlan(saved, { ...draft, alt: { fr: 'Le Louvre', en: '' } })).toEqual([
      { kind: 'content', language: 'fr', request: { ...savedContent, imageAlt: 'Le Louvre' } },
    ])
    expect(buildQuestionPlan(saved, { ...draft, correct: 2 })).toEqual([{ kind: 'correctAnswer', correctAnswer: 'C' }])
  })

  it("retire la description avec l'image", () => {
    const draft = { ...draftFromQuestion(saved), imageUrl: undefined }
    expect(buildQuestionPlan(saved, draft)).toEqual([
      { kind: 'content', language: 'fr', request: { ...savedContent, imageAlt: null } },
      { kind: 'imageUrl', imageUrl: null },
    ])
  })

  it('ajoute une traduction complète, jamais une partielle', () => {
    const draft = draftFromQuestion(saved)
    const translated = {
      ...draft,
      texts: { ...draft.texts, en: 'Which city?' },
      answers: { ...draft.answers, en: ['Paris', 'Lyon', 'Lille', 'Nice'] },
      alt: { ...draft.alt, en: 'The Eiffel Tower' },
    }
    expect(buildQuestionPlan(saved, translated)).toEqual([
      { kind: 'content', language: 'en', request: { text: 'Which city?', answers, imageAlt: 'The Eiffel Tower' } },
    ])
    expect(isReady({ ...translated, alt: { ...translated.alt, en: '' } }, false)).toBe(false)
  })
})
