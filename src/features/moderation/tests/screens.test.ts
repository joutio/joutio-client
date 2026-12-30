// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useStaffTopicsScreen } from '../../topics/screens.js'
import {
  useContentNoticeScreen,
  useContentNoticesScreen,
  useModerationPlayersScreen,
  useModerationQuestionScreen,
  useStaffMediaObjectScreen,
  useStaffMediaScreen,
  useStaffMediaStats,
  useStaffMediaUsageScreen,
  useStaffPlayerReportsScreen,
  useStaffPlayerScreen,
} from '../screens.js'

it.each([
  [
    'les sujets',
    () => useStaffTopicsScreen({ official: true }),
    '/api/admin/screens/topics',
    { query: { official: true, page: 0 } },
  ],
  [
    'les joueurs',
    () => useModerationPlayersScreen({ q: 'ana', reports: 'OPEN' }),
    '/api/admin/screens/players',
    { query: { q: 'ana', reports: 'OPEN', page: 0 } },
  ],
  ["le dossier d'un joueur", () => useStaffPlayerScreen('u1'), '/api/admin/screens/players/u1', {}],
  [
    "les signalements d'un joueur",
    () => useStaffPlayerReportsScreen('u1', { closed: true, reason: 'SPAM' }),
    '/api/admin/screens/players/u1/reports',
    { query: { closed: true, reason: 'SPAM', page: 0 } },
  ],
  [
    'les contenus notifiés',
    () => useContentNoticesScreen({ decided: true, topicId: 't1' }),
    '/api/admin/screens/content-notices',
    { query: { decided: true, topicId: 't1', page: 0 } },
  ],
  [
    'les médias',
    () => useStaffMediaScreen({ unused: true }),
    '/api/admin/screens/media/objects',
    { query: { unused: true, page: 0 } },
  ],
  [
    'une image',
    () => useStaffMediaObjectScreen('a.png'),
    '/api/admin/screens/media/object',
    { query: { key: 'a.png' } },
  ],
  ['les volumes du stockage', () => useStaffMediaStats(), '/api/admin/media/stats', {}],
  [
    'le stockage par joueur',
    () => useStaffMediaUsageScreen(),
    '/api/admin/screens/media/usage',
    { query: { page: 0 } },
  ],
  ['un contenu notifié', () => useContentNoticeScreen('n1'), '/api/admin/screens/content-notices/n1', {}],
  ["le dossier d'une question", () => useModerationQuestionScreen('q1'), '/api/admin/screens/questions/q1', {}],
])('%s se relisent sur MODERATION, pas sur un autre signal', async (_name, screen, path, params) => {
  const http = fakeHttp({
    get: () => ({
      content: [],
      last: true,
      pageNumber: 0,
      topics: { content: [], last: true, pageNumber: 0 },
      reports: { content: [], last: true, pageNumber: 0 },
      notices: { content: [], last: true, pageNumber: 0 },
      media: { content: [], last: true, pageNumber: 0 },
    }),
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
