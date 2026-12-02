import { describe, expect, it } from 'vitest'
import type { QueryEventOf } from '../../../core/catalog/catalog.js'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'
import { questionPatchOf } from '../domain/question-patch.js'
import { applyTopicEdit, topicEdit } from '../domain/topic-edit.js'
import {
  onQuestionReportsEvent,
  onTopicsByMemberEvent,
  type QuestionReportsResponse,
  type TopicsByMemberResponse,
} from '../domain/workshop-lists.js'
import type { ReportedQuestion } from '../types.js'

const topic: TopicResponse = {
  topicId: 't1',
  names: { fr: 'Histoire' },
  descriptions: { fr: 'Ancienne', en: 'Old' },
  category: 'HISTORY',
  imageUrl: 'https://i/1.webp',
  bannerUrl: null,
  pictogramUrl: 'https://p/1.svg',
  titles: {},
  status: 'DRAFT',
  official: false,
  closed: false,
  closedReason: null,
  creatorId: 'u1',
  version: 3,
}

describe('applyTopicEdit', () => {
  it('changes only the given fields, as theme does', () => {
    const next = applyTopicEdit(
      topic,
      topicEdit('t1', { names: { en: 'History' }, descriptions: { en: '' }, pictogramUrl: '', bannerUrl: 'https://b' }),
    )
    expect(next.names).toEqual({ fr: 'Histoire', en: 'History' })
    expect(next.descriptions).toEqual({ fr: 'Ancienne' })
    expect(next.pictogramUrl).toBeNull()
    expect(next.bannerUrl).toBe('https://b')
    expect(next.imageUrl).toBe('https://i/1.webp')
  })
})

describe('onTopicsByMemberEvent', () => {
  const list: TopicsByMemberResponse = { userId: 'u1', topics: [{ topicId: 't1', role: 'CREATOR' }], version: 1 }
  const event = (type: string, payload: object) =>
    ({ query: 'topics-by-member', key: 'u1', version: 2, type, payload }) as QueryEventOf<'topics-by-member'>

  it('puts a joined topic first and replaces a changed role', () => {
    expect(onTopicsByMemberEvent(list, event('Joined', { topicId: 't2', role: 'WRITER' })).topics).toEqual([
      { topicId: 't2', role: 'WRITER' },
      { topicId: 't1', role: 'CREATOR' },
    ])
    expect(onTopicsByMemberEvent(list, event('Left', { topicId: 't1' })).topics).toEqual([])
  })
})

describe('onQuestionReportsEvent', () => {
  const entry = (questionId: string, createdAt: string) =>
    ({
      question: { questionId },
      reports: [{ reportId: `r-${questionId}`, createdAt }],
      history: null,
    }) as unknown as ReportedQuestion
  const file: QuestionReportsResponse = {
    topicId: 't1',
    questions: [entry('q1', '2026-12-01T10:00:00Z'), entry('q2', '2026-12-01T09:00:00Z')],
    version: 4,
  }
  const event = (type: string, payload: object) =>
    ({ query: 'question-reports', key: 'u1:t1', version: 5, type, payload }) as QueryEventOf<'question-reports'>

  it('moves a newly reported question first, and drops a cleared one', () => {
    const upserted = onQuestionReportsEvent(file, event('Upserted', { question: entry('q2', '2026-12-01T11:00:00Z') }))
    expect(upserted.questions.map((item) => item.question.questionId)).toEqual(['q2', 'q1'])
    const removed = onQuestionReportsEvent(file, event('Removed', { questionId: 'q1' }))
    expect(removed.questions.map((item) => item.question.questionId)).toEqual(['q2'])
  })
})

describe('questionPatchOf', () => {
  it('folds the operations into one patch, a cleared image going as an empty string', () => {
    expect(
      questionPatchOf([
        { kind: 'text', language: 'fr', text: 'Ville ?' },
        { kind: 'answers', language: 'fr', answers: [{ choice: 'A', text: 'Paris' }] },
        { kind: 'imageUrl', imageUrl: null },
      ]),
    ).toEqual({
      contents: { fr: { text: 'Ville ?', answers: { A: 'Paris' }, imageAlt: null } },
      correctAnswer: null,
      imageUrl: '',
    })
    expect(questionPatchOf([])).toBeNull()
  })
})
