// @vitest-environment jsdom
import { useQuery } from '@tanstack/react-query'
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithJoutio } from '../../../testing/joutio.js'
import { READ_ON_OPEN } from '../client.js'
import { useRefreshStale } from '../use-refresh-stale.js'

describe('useRefreshStale', () => {
  it('relit les lectures périmées affichées et laisse les autres', async () => {
    const list = vi.fn(async () => 'liste')
    const resource = vi.fn(async () => 'ressource')
    const { result } = renderWithJoutio(() => ({
      list: useQuery({ queryKey: ['list'], queryFn: list, ...READ_ON_OPEN }),
      resource: useQuery({ queryKey: ['resource'], queryFn: resource }),
      refresh: useRefreshStale(),
    }))
    await waitFor(() => expect(result.current.resource.data).toBe('ressource'))
    await waitFor(() => expect(result.current.list.data).toBe('liste'))

    act(() => result.current.refresh())

    await waitFor(() => expect(list).toHaveBeenCalledTimes(2))
    expect(resource).toHaveBeenCalledTimes(1)
  })
})
