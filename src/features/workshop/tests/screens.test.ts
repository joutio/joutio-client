// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { useQuestionReportScreen, useWorkshopScreen, useWorkshopTopicScreen } from '../screens.js'

const answer = { topics: { content: [], last: true, pageNumber: 0 } }

/** Ouvre un écran sous une connexion, une fois lu ; `reads` compte ses lectures. */
async function open(screen: () => { isFetching: boolean; isSuccess: boolean }) {
  const http = fakeHttp({ get: () => answer })
  const fake = fakeRealtime()
  const { result } = renderWithJoutio(
    () => {
      useRealtime()
      return screen()
    },
    { http, realtime: fake.realtime },
  )
  const settled = () => waitFor(() => expect(result.current).toMatchObject({ isFetching: false, isSuccess: true }))
  await settled()
  return {
    reads: () => http.get.mock.calls.length,
    signal: async (type: string, ...ids: string[]) => {
      act(() => fake.push('feed', { type, ids }))
      await settled()
    },
  }
}

describe("écrans de l'atelier", () => {
  it.each([
    ['un sujet', () => useWorkshopTopicScreen('t1')],
    ['un signalement', () => useQuestionReportScreen('r1')],
  ])('%s se relit quand la modération change (staff)', async (_name, screen) => {
    const { signal, reads } = await open(screen)
    const before = reads()
    await signal('MODERATION')
    expect(reads()).toBe(before + 1)
  })

  it('un sujet se relit sur son signal, pas sur celui d’un autre', async () => {
    const { signal, reads } = await open(() => useWorkshopTopicScreen('t1'))
    const before = reads()
    await signal('WORKSHOP', 't2')
    expect(reads()).toBe(before)
    await signal('WORKSHOP', 't1')
    expect(reads()).toBe(before + 1)
  })

  it('« Mes sujets », personnel, ignore la modération', async () => {
    const { signal, reads } = await open(() => useWorkshopScreen())
    const before = reads()
    await signal('MODERATION')
    expect(reads()).toBe(before)
    await signal('WORKSHOP', 't1')
    expect(reads()).toBe(before + 1)
  })
})
