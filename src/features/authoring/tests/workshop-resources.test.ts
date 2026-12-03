import { describe, expect, it } from 'vitest'
import type { QueryEventOf } from '../../../core/catalog/catalog.js'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'
import { questionPatchOf } from '../domain/question-patch.js'
import { applyTopicEdit, topicEdit } from '../domain/topic-edit.js'
import {
  onQuestionReportThreadEvent,
  reportedQuestionOf,
  type QuestionReportThreadResponse,
} from '../domain/workshop-lists.js'
import type { QuestionEditorView } from '../types.js'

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
  updatedBy: 'u1',
  createdAt: '2026-12-01T10:00:00Z',
  updatedAt: '2026-12-01T10:00:00Z',
  members: { u1: 'CREATOR' },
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

describe('onQuestionReportThreadEvent', () => {
  const report = (
    reportId: string,
    status: 'OPEN' | 'RESOLVED',
    createdAt: string,
    reviewedAt: string | null = null,
  ) => ({
    reportId,
    reasons: ['QUESTION' as const],
    comment: null,
    language: null,
    snapshot: null,
    status,
    createdAt,
    reviewedAt,
    resolutionNote: null,
  })
  const thread: QuestionReportThreadResponse = {
    questionId: 'q1',
    topicId: 't1',
    reports: [
      report('r2', 'OPEN', '2026-12-01T11:00:00Z'),
      report('r1', 'RESOLVED', '2026-12-01T09:00:00Z', '2026-12-01T10:00:00Z'),
    ],
    version: 4,
  }
  const event = (type: string, payload: object) =>
    ({
      query: 'question-report-thread',
      key: 'u1:q1',
      version: 5,
      type,
      payload,
    }) as QueryEventOf<'question-report-thread'>

  it('puts a new report first, without its reporter, and closes a reviewed one', () => {
    const reported = onQuestionReportThreadEvent(
      thread,
      event('QuestionReportedEvent', {
        reportId: 'r3',
        reporterId: 'secret',
        reasons: ['IMAGE', 'ANSWERS'],
        comment: 'Faux',
        language: 'fr',
        snapshot: {
          questionText: 'Q ?',
          imageUrl: null,
          answers: { B: 'b', A: 'a' },
          translations: {},
          correctAnswer: 'A',
          language: 'fr',
          source: 'PLAYED',
        },
        reportedAt: '2026-12-01T12:00:00Z',
      }),
    )
    expect(reported.reports[0]).toMatchObject({ reportId: 'r3', status: 'OPEN', reasons: ['ANSWERS', 'IMAGE'] })
    expect(reported.reports[0]?.snapshot?.answers).toEqual([
      { choice: 'A', text: 'a' },
      { choice: 'B', text: 'b' },
    ])
    expect(JSON.stringify(reported)).not.toContain('secret')
    const reviewed = onQuestionReportThreadEvent(
      thread,
      event('QuestionReportReviewedEvent', {
        reportId: 'r2',
        status: 'DISMISSED',
        reviewedAt: 'x',
        note: null,
        openReports: 0,
      }),
    )
    expect(reviewed.reports[0]).toMatchObject({ status: 'DISMISSED', reviewedAt: 'x' })
  })

  it('composes the queue entry: open reports and the history of the closed ones, none once all are closed', () => {
    const question = { questionId: 'q1' } as QuestionEditorView
    expect(reportedQuestionOf(question, thread)).toMatchObject({
      reports: [{ reportId: 'r2' }],
      history: { closedCount: 1, lastStatus: 'RESOLVED', lastReviewedAt: '2026-12-01T10:00:00Z' },
      question: { openReportCount: 1, totalReportCount: 2 },
    })
    expect(reportedQuestionOf(question, { ...thread, reports: [thread.reports[1]!] })).toBeNull()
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
