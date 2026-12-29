import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import { moderationTopicSummary } from '../domain/topics.js'

const t: Translator = (key, values) => translate('fr', key, values)
const topic = { creatorPseudonym: 'Sofia', status: 'PUBLISHED', closed: false, approvedQuestions: 52 } as const

describe('moderationTopicSummary', () => {
  it('dit le créateur, le statut et les questions approuvées', () => {
    expect(moderationTopicSummary(topic, t)).toBe('par Sofia · Publié · 52 questions')
    expect(moderationTopicSummary({ ...topic, status: 'DRAFT', approvedQuestions: 1 }, t)).toBe(
      'par Sofia · Brouillon · 1 question',
    )
  })

  it("« Fermé » l'emporte sur le statut", () => {
    expect(moderationTopicSummary({ ...topic, closed: true }, t)).toBe('par Sofia · Fermé · 52 questions')
  })

  it('omet un créateur absent', () => {
    expect(moderationTopicSummary({ ...topic, creatorPseudonym: null }, t)).toBe('Publié · 52 questions')
  })
})
