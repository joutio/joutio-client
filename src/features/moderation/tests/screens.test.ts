// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useModerationTopicsScreen } from '../screens.js'

it('les sujets se relisent sur MODERATION, pas sur un autre signal', async () => {
  const http = fakeHttp({ get: () => ({ content: [], last: true, pageNumber: 0 }) })
  const fake = fakeRealtime()
  const { result } = renderWithJoutio(
    () => {
      useRealtime()
      return useModerationTopicsScreen({ official: true })
    },
    { http, realtime: fake.realtime },
  )
  const settled = () => waitFor(() => expect(result.current).toMatchObject({ isFetching: false, isSuccess: true }))
  const signal = async (type: string) => {
    act(() => fake.push('feed', { type, ids: [] }))
    await settled()
  }
  await settled()
  expect(http.get.mock.calls[0]).toMatchObject(['/api/admin/screens/topics', { query: { official: true, page: 0 } }])
  const before = http.get.mock.calls.length
  await signal('WORKSHOP')
  expect(http.get.mock.calls.length).toBe(before)
  await signal('MODERATION')
  expect(http.get.mock.calls.length).toBe(before + 1)
})
