// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { deferred, fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { queryEntryKey, selectQueryPayload } from '../../../core/catalog/use-joutio-query.js'
import {
  useModerateQuestion,
  useReportQuestion,
  useReportUser,
  useSaveQuestion,
  useUpdateTopicNames,
} from '../hooks/use-authoring-mutations.js'
import { authoringKeys } from '../query/keys.js'
import type { QuestionEditorView } from '../types.js'

const question = (questionId: string, status: QuestionEditorView['status']) =>
  ({ questionId, status, contents: [], openReportCount: 0 }) as unknown as QuestionEditorView

const entry = (payload: unknown, version = 1) => ({ value: { query: '', key: '', version, payload }, patches: [] })

describe('authoring mutations', () => {
  it('renaming a topic shows the new name at once through its resource, and takes it back on refusal', async () => {
    const pending = deferred()
    const http = fakeHttp({ post: () => pending.promise })
    const { result, client } = renderWithJoutio(() => useUpdateTopicNames('t1'), { http })
    client.setQueryData(queryEntryKey('topic', 't1'), entry({ topicId: 't1', names: { fr: 'Rois' }, descriptions: {} }))
    const names = () =>
      selectQueryPayload(client.getQueryData(queryEntryKey('topic', 't1')) as never) as { names: object } | null

    act(() => result.current.mutate({ en: 'Kings' }))
    await waitFor(() => expect(names()?.names).toEqual({ fr: 'Rois', en: 'Kings' }))
    expect(http.post).toHaveBeenCalledWith('/api/commands/edit-topic', {
      body: { topicId: 't1', names: { en: 'Kings' } },
    })

    await act(async () => pending.reject(new Error('refused')))
    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(names()?.names).toEqual({ fr: 'Rois' })
    expect(http.get).not.toHaveBeenCalled()
  })

  it('approving a pending question sends the catalogue command, the list follows once accepted', async () => {
    const pending = deferred<{ id: null; version: null }>()
    const http = fakeHttp({ post: () => pending.promise })
    const { result, client } = renderWithJoutio(() => useModerateQuestion('t1'), { http })
    client.setQueryData(authoringKeys.questions('t1'), [question('q1', 'PENDING'), question('q2', 'APPROVED')])

    act(() => result.current.mutate({ questionId: 'q1', decision: 'approve' }))
    await waitFor(() =>
      expect(http.post).toHaveBeenCalledWith('/api/commands/approve-question', {
        body: { questionId: 'q1', note: null },
      }),
    )
    expect(client.getQueryData(authoringKeys.questions('t1'))?.[0]?.status).toBe('PENDING')

    await act(async () => pending.resolve({ id: null, version: null }))
    await waitFor(() => expect(client.getQueryData(authoringKeys.questions('t1'))?.[0]?.status).toBe('APPROVED'))
  })

  it('saving a question sends one patch, then resolves each open report of the question', async () => {
    const http = fakeHttp({ post: () => Promise.resolve({ id: null, version: null }) })
    const { result, client } = renderWithJoutio(() => useSaveQuestion('t1', 'u1'), { http })
    client.setQueryData(authoringKeys.questions('t1'), [{ ...question('q1', 'APPROVED'), openReportCount: 2 }])
    client.setQueryData(
      queryEntryKey('question-reports', 'u1:t1'),
      entry({
        topicId: 't1',
        questions: [
          {
            question: question('q1', 'APPROVED'),
            reports: [
              { reportId: 'r1', status: 'OPEN' },
              { reportId: 'r2', status: 'DISMISSED' },
            ],
            history: null,
          },
        ],
      }),
    )

    act(() =>
      result.current.mutate({
        questionId: 'q1',
        operations: [{ kind: 'correctAnswer', correctAnswer: 'B' }],
        resolveReports: true,
      }),
    )
    await waitFor(() => expect(result.current.data).toEqual({ id: 'q1', reportsResolved: true }))
    expect(http.post).toHaveBeenCalledWith('/api/commands/edit-question', {
      body: { questionId: 'q1', contents: {}, correctAnswer: 'B', imageUrl: null },
    })
    expect(http.post).toHaveBeenCalledWith('/api/commands/resolve-question-report', {
      body: { reportId: 'r1', resolution: 'RESOLVED', note: null },
    })
    expect(http.post).not.toHaveBeenCalledWith('/api/commands/resolve-question-report', {
      body: expect.objectContaining({ reportId: 'r2' }),
    })
    expect(client.getQueryData(authoringKeys.questions('t1'))?.[0]).toMatchObject({
      correctAnswer: 'B',
      openReportCount: 0,
    })
  })
})

describe('reports', () => {
  it('reports a question with the game it was played in and the language it was read in', async () => {
    const http = fakeHttp()
    const { result } = renderWithJoutio(() => useReportQuestion(), { http })

    await act(async () =>
      result.current.mutateAsync({
        questionId: 'q1',
        report: { gameId: 'g1', reasons: ['ANSWERS'], comment: 'B est juste', language: 'en' },
      }),
    )
    expect(http.post).toHaveBeenCalledWith('/api/commands/report-question', {
      body: { questionId: 'q1', gameId: 'g1', reasons: ['ANSWERS'], comment: 'B est juste', language: 'en' },
    })
    expect(http.get).not.toHaveBeenCalled()
  })

  it('reports a player from a finished game', async () => {
    const http = fakeHttp()
    const { result } = renderWithJoutio(() => useReportUser(), { http })

    await act(async () => result.current.mutateAsync({ userId: 'u2', report: { reasons: ['CHEATING'], gameId: 'g1' } }))
    expect(http.post).toHaveBeenCalledWith('/api/commands/report-player', {
      body: { userId: 'u2', reasons: ['CHEATING'], comment: null, gameId: 'g1' },
    })
  })
})
