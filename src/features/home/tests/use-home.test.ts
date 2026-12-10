// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { seedResource } from '../../../testing/resources.js'
import { useHome } from '../hooks/use-home.js'

const card = (topicId: string, category: string) => ({
  topicId,
  names: { fr: topicId },
  description: null,
  descriptions: {},
  category,
  imageUrl: null,
  bannerUrl: null,
  pictogramUrl: null,
  followersCount: 0,
  questionsCount: 7,
  status: 'PUBLISHED',
  official: false,
  creatorId: null,
  titles: {},
})
const topic = (topicId: string, category: string, status = 'PUBLISHED') => ({
  topicId,
  names: { fr: topicId },
  descriptions: {},
  category,
  imageUrl: null,
  bannerUrl: null,
  pictogramUrl: null,
  titles: {},
  status,
  official: false,
  closed: false,
  closedReason: null,
  creatorId: 'c',
  updatedBy: 'c',
  createdAt: '2026-12-01T10:00:00Z',
  updatedAt: '2026-12-01T10:00:00Z',
  members: { c: 'CREATOR' },
  version: 1,
})
const follow = (topicId: string, followed: boolean) => ({
  followId: `me:${topicId}`,
  topicId,
  userId: 'me',
  followed,
  changedAt: '2026-12-01T10:00:00Z',
  version: 1,
})
const CATEGORY: Record<string, string> = {
  t1: 'MUSIC',
  t2: 'MUSIC',
  t3: 'SCIENCE',
  h1: 'HISTORY',
  h2: 'HISTORY',
  s1: 'SCIENCE',
  f1: 'HISTORY',
}

describe('useHome', () => {
  it('composes the rails from catalogue pages, followed topics and recommendations, held by the topic resources', async () => {
    const http = fakeHttp({
      get: (path, options) => {
        const query = options?.query as Record<string, unknown>
        if (path === '/api/queries/topics' && query.sort === 'TRENDING')
          return {
            content: [card('t1', 'MUSIC'), card('t2', 'MUSIC')],
            page: 0,
            size: 10,
            totalElements: 2,
            last: true,
          }
        if (path === '/api/queries/topics' && query.sort === 'RECENT')
          return { content: [card('t3', 'SCIENCE')], page: 0, size: 10, totalElements: 1, last: true }
        if (path === '/api/queries/followed-topics') return [follow('f1', true)]
        if (path === '/api/queries/recommended-topics')
          return [card('h1', 'HISTORY'), card('h2', 'HISTORY'), card('s1', 'SCIENCE')]
        throw new Error(`unexpected GET ${path}`)
      },
    })
    const { result, client } = renderWithJoutio(() => useHome('me'), { http })
    seedResource(client, 'profile-settings', 'me', {
      userId: 'me',
      language: 'fr',
      interests: ['HISTORY', 'SCIENCE'],
      autoTrainOnTimeout: false,
      onboardingCompletedAt: '2026-12-01T10:00:00Z',
      version: 1,
    })
    for (const [id, category] of Object.entries(CATEGORY)) {
      seedResource(client, 'topic', id, topic(id, category, id === 't2' ? 'DRAFT' : 'PUBLISHED'))
      seedResource(client, 'topic-popularity', id, {
        topicId: id,
        followers: 3,
        games: 0,
        approvedQuestions: 7,
        freshAt: null,
        version: 1,
      })
      seedResource(client, 'topic-follow', `me:${id}`, follow(id, id === 'f1'))
    }

    await waitFor(() => expect(result.current.data).toBeDefined())
    const ids = (cards: { topicId: string }[] | undefined) => cards?.map((item) => item.topicId)
    expect(ids(result.current.data?.followedTopics)).toEqual(['f1'])
    // Un sujet repassé en brouillon (ressource `topic`) quitte le rail.
    expect(ids(result.current.data?.trendingTopics)).toEqual(['t1'])
    expect(ids(result.current.data?.newTopics)).toEqual(['t3'])
    expect(ids(result.current.data?.recommendedTopics)).toEqual(['h1', 's1', 'h2'])
    expect(http.get).toHaveBeenCalledWith(
      '/api/queries/recommended-topics',
      expect.objectContaining({
        query: expect.objectContaining({ interests: 'HISTORY,SCIENCE', exclude: 'f1', perCategory: 10 }),
      }),
    )
  })
})
