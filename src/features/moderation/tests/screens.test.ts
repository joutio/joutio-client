// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useStaffTopicsScreen } from '../../topics/screens.js'
import { useModerationQuestionScreen, useModerationQuestionsScreen } from '../screens.js'

it.each([
  [
    'les sujets',
    () => useStaffTopicsScreen({ official: true }),
    '/api/admin/screens/topics',
    { query: { official: true, page: 0 } },
  ],
  [
    'les questions',
    () => useModerationQuestionsScreen({ closed: false }),
    '/api/admin/screens/questions',
    { query: { closed: false, page: 0 } },
  ],
  ["le dossier d'une question", () => useModerationQuestionScreen('q1'), '/api/admin/screens/questions/q1', {}],
])('%s se relisent sur MODERATION, pas sur un autre signal', async (_name, screen, path, params) => {
  const http = fakeHttp({
    get: () => ({ content: [], last: true, pageNumber: 0, topics: { content: [], last: true, pageNumber: 0 } }),
  })
  const fake = fakeRealtime()
  const { result } = renderWithJoutio(
    () => {
      useRealtime()
      return screen()
    },
    { http, realtime: fake.realtime },
  )
  const settled = () => waitFor(() => expect(result.current).toMatchObject({ isFetching: false, isSuccess: true }))
  const signal = async (type: string) => {
    act(() => fake.push('feed', { type, ids: [] }))
    await settled()
  }
  await settled()
  expect(http.get.mock.calls[0]).toMatchObject([path, params])
  const before = http.get.mock.calls.length
  await signal('WORKSHOP')
  expect(http.get.mock.calls.length).toBe(before)
  await signal('MODERATION')
  expect(http.get.mock.calls.length).toBe(before + 1)
})
