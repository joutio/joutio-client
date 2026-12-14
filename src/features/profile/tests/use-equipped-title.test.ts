// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Language } from '../../../core/types/common.js'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { useEquippedTitle } from '../hooks/use-equipped-title.js'

const topicValue = (titles: Record<string, Record<string, string>>) => ({
  query: 'topic',
  key: 'histoire',
  version: 3,
  payload: {
    topicId: 'histoire',
    names: { fr: 'Histoire', en: 'History' },
    titles,
  },
})

const httpWith = (value: unknown) => fakeHttp({ get: () => Promise.resolve(value) })

describe('useEquippedTitle', () => {
  it('reads the topic resource and resolves the worn title in the reader language', async () => {
    let language: Language = 'en'
    const http = httpWith(topicValue({ fr: { OR: "Maréchal d'Empire" }, en: { OR: 'Field Marshal' } }))
    const { result, rerender } = renderWithJoutio(() => useEquippedTitle('histoire:OR', language), { http })
    await waitFor(() => expect(result.current).toEqual({ topicId: 'histoire', tier: 'OR', label: 'Field Marshal' }))
    language = 'fr'
    rerender()
    await waitFor(() => expect(result.current).toEqual({ topicId: 'histoire', tier: 'OR', label: "Maréchal d'Empire" }))
    expect(http.get).toHaveBeenCalledTimes(1)
    expect(http.get).toHaveBeenCalledWith('/api/queries/topic/histoire', expect.objectContaining({ signal: expect.anything() }))
  })

  it('does not fetch anything without a worn title or with a malformed key', async () => {
    const http = httpWith(topicValue({}))
    const empty = renderWithJoutio(() => useEquippedTitle(null, 'fr'), { http })
    await waitFor(() => expect(empty.result.current).toBeNull())
    const malformed = renderWithJoutio(() => useEquippedTitle('histoire', 'fr'), { http })
    await waitFor(() => expect(malformed.result.current).toBeNull())
    expect(http.get).not.toHaveBeenCalled()
  })

  it('shows the translated tier alone when the topic was deleted', async () => {
    const http = httpWith({ query: 'topic', key: 'histoire', version: 4, payload: null })
    const { result } = renderWithJoutio(() => useEquippedTitle('histoire:OR', 'en'), { http })
    await waitFor(() => expect(result.current?.label).toBe('Gold'))
  })
})
