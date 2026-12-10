import { describe, expect, it } from 'vitest'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'
import { contentsOf } from '../authoring.js'
import { applyQuestionOperations } from '../domain/question-cache.js'
import { withTopicDescription, withTopicMedia, withTopicName, withTopicTitles } from '../domain/topic-edit.js'
import { reportedQuestionOf, type QuestionReportThreadResponse } from '../domain/workshop-lists.js'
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
  team: { u1: 'CREATOR' },
  version: 3,
}

describe('topic edits', () => {
  it('changes only the field of each command, as theme does', () => {
    expect(withTopicName(topic, 'en', 'History').names).toEqual({ fr: 'Histoire', en: 'History' })
    expect(withTopicDescription(topic, 'en', '').descriptions).toEqual({ fr: 'Ancienne' })
    expect(withTopicDescription(topic, 'en', null).descriptions).toEqual({ fr: 'Ancienne' })
    expect(withTopicDescription(topic, 'en', 'Past').descriptions).toEqual({ fr: 'Ancienne', en: 'Past' })
    expect(withTopicMedia(topic, 'pictogramUrl', '').pictogramUrl).toBeNull()
    const bannered = withTopicMedia(topic, 'bannerUrl', 'https://b')
    expect(bannered.bannerUrl).toBe('https://b')
    expect(bannered.imageUrl).toBe('https://i/1.webp')
    expect(withTopicTitles(topic, 'fr', { OR: 'Connétable' }).titles).toEqual({ fr: { OR: 'Connétable' } })
  })
})

describe('reportedQuestionOf', () => {
  const report = (
    reportId: string,
    status: 'OPEN' | 'RESOLVED',
    createdAt: string,
    reviewedAt: string | null = null,
  ) => ({
    reportId,
    reasons: ['QUESTION' as const],
    comment: null,
    language: 'fr' as const,
    snapshot: { contents: {}, correctAnswer: 'A' as const, imageUrl: null },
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

describe('question contents', () => {
  const question = {
    questionId: 'q1',
    contents: [{ language: 'fr', text: 'Ville ?', answers: [], imageAlt: null }],
    correctAnswer: 'A',
    imageUrl: 'https://i/q.webp',
  } as unknown as QuestionEditorView

  it('lists the served contents, French first, answers in the order of the choices', () => {
    const contents = contentsOf({
      en: { text: 'City?', answers: { B: 'b', A: 'a', C: 'c', D: 'd' } },
      fr: { text: 'Ville ?', answers: { A: 'a', B: 'b', C: 'c', D: 'd' }, imageAlt: 'Une ville' },
    })
    expect(contents.map((content) => content.language)).toEqual(['fr', 'en'])
    expect(contents[1]?.answers.map((answer) => answer.choice)).toEqual(['A', 'B', 'C', 'D'])
    expect(contents[0]?.imageAlt).toBe('Une ville')
    expect(contents[1]?.imageAlt).toBeNull()
  })

  it('replaces the content of a language, or adds it, and clears the image', () => {
    const english = { language: 'en' as const, text: 'City?', answers: [], imageAlt: null }
    const french = { language: 'fr' as const, text: 'Quelle ville ?', answers: [], imageAlt: null }
    const next = applyQuestionOperations(
      question,
      'q1',
      [
        { kind: 'content', content: english },
        { kind: 'content', content: french },
        { kind: 'imageUrl', imageUrl: null },
      ],
      'now',
    )
    expect(next?.contents).toEqual([english, french])
    expect(next?.imageUrl).toBeNull()
  })
})
