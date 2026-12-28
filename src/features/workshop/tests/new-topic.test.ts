import { beforeEach, describe, expect, it } from 'vitest'
import { emptyDraft } from '../domain/question-draft.js'
import { premiumOfferOf } from '../../account/domain/premium.js'
import { createTopicRequest, draftRefusalOf, hasNewTopicContent, useNewTopic } from '../new-topic.js'

const question = {
  ...emptyDraft(),
  texts: { fr: ' Qui ? ', en: '' },
  answers: { fr: ['Un', 'Deux', 'Trois', 'Quatre'], en: ['', '', '', ''] },
  correct: 1,
}

describe('useNewTopic', () => {
  beforeEach(() => useNewTopic.getState().reset())

  it('n’a rien à perdre tant que rien n’est saisi', () => {
    useNewTopic.getState().set({ names: { fr: '  ', en: '' } })
    expect(hasNewTopicContent(useNewTopic.getState())).toBe(false)
  })

  it('envoie ce qui est saisi, sans les champs vides', () => {
    const { set, saveQuestion, saveMember } = useNewTopic.getState()
    set({ names: { fr: ' Volcans ', en: '' }, category: 'SCIENCE' })
    saveQuestion(question)
    saveMember({ playerId: 'p2' } as never, 'WRITER')
    saveMember({ playerId: 'p2' } as never, 'ADMIN')

    const request = createTopicRequest(useNewTopic.getState())

    expect(request).toMatchObject({ names: { fr: 'Volcans' }, descriptions: {}, category: 'SCIENCE', titles: {} })
    expect(request.questions).toHaveLength(1)
    expect(request.questions[0]?.correctAnswer).toBe('B')
    expect(request.members).toEqual([{ playerId: 'p2', role: 'ADMIN' }])
    expect(hasNewTopicContent(useNewTopic.getState())).toBe(true)
  })

  it('remplace ou retire une question par sa clé', () => {
    useNewTopic.getState().saveQuestion(question)
    const key = useNewTopic.getState().questions[0]!.key
    useNewTopic.getState().saveQuestion({ ...question, correct: 2 }, key)
    expect(useNewTopic.getState().questions.map((it) => it.draft.correct)).toEqual([2])
    useNewTopic.getState().removeQuestion(key)
    expect(useNewTopic.getState().questions).toEqual([])
  })
})

describe('draftRefusalOf', () => {
  const quota = {
    premium: false,
    publishedTopics: 0,
    maxPublishedTopics: 1,
    premiumMaxPublishedTopics: 10,
    maxDraftTopics: 3,
    premiumMaxDraftTopics: 20,
    canDraft: false,
    maxQuestionsPerTopic: 30,
    minimumPlayableQuestions: 7,
    frozen: false,
  }

  it('ne refuse rien quand le serveur permet un brouillon de plus', () => {
    expect(draftRefusalOf({ ...quota, canDraft: true })).toBeNull()
  })

  it('refuse comme le serveur, et ouvre l’offre Premium quand elle monte le plafond', () => {
    expect(premiumOfferOf(draftRefusalOf(quota))).toEqual({ reason: 'drafts', limit: 3, premiumLimit: 20 })
    expect(premiumOfferOf(draftRefusalOf({ ...quota, premium: true, maxDraftTopics: 20 }))).toBeNull()
  })
})
