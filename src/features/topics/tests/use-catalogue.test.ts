// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { DEFAULT_TOPIC_SORT } from '../services/topics-query.service.js'
import { useCatalogue } from '../hooks/use-topics.js'
import type { CatalogueFilters } from '../types.js'

const all: CatalogueFilters = { query: '', categories: [], sort: DEFAULT_TOPIC_SORT, hideFollowed: false }

describe('useCatalogue', () => {
  it('switches between the catalogue and « Mes sujets » without changing its hooks', async () => {
    const http = fakeHttp({
      get: (path) =>
        path === '/api/queries/my-topics'
          ? []
          : { content: [], last: true, number: 0, size: 20, totalElements: 0, totalPages: 0 },
    })
    let filters = all
    const { result, rerender } = renderWithJoutio(() => useCatalogue(filters, 'u1'), { http })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    filters = { ...all, mine: true }
    rerender()
    await waitFor(() => expect(result.current.data?.pages[0]?.topics).toEqual([]))

    filters = all
    rerender()
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
  })
})
