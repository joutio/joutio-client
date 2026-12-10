import { describe, expect, expectTypeOf, it } from 'vitest'
import type { useNotifications } from '../../../features/notifications/hooks/use-notifications.js'
import type { NotificationResponse } from '../../../features/notifications/types.js'
import type { useHistory } from '../../../features/profile/hooks/use-profile.js'
import type { GameHistoryItemView } from '../../../features/profile/types.js'
import type { useContacts } from '../../../features/social/hooks/use-contacts.js'
import type { SearchResponse } from '../../types/common.js'
import { MAX_PAGES, nextPage, pageQuery } from '../pages.js'

type Pages<THook extends (...args: never[]) => { data: unknown }> =
  NonNullable<ReturnType<THook>['data']> extends {
    pages: infer P
  }
    ? P
    : never

describe('pageQuery', () => {
  it('types the pages of every paginated list as SearchResponse, skipToken included', () => {
    expectTypeOf<Pages<typeof useHistory>>().toEqualTypeOf<SearchResponse<GameHistoryItemView>[]>()
    expectTypeOf<Pages<typeof useContacts>>().toEqualTypeOf<SearchResponse<string>[]>()
    expectTypeOf<Pages<typeof useNotifications>>().toEqualTypeOf<SearchResponse<NotificationResponse>[]>()
  })

  it('reads page 0 first, then the next page until the last one', () => {
    const options = pageQuery(async (page) => ({ content: [], pageNumber: page, last: page === 1 }))
    expect(options.initialPageParam).toBe(0)
    expect(options.maxPages).toBe(MAX_PAGES)
    expect(nextPage({ pageNumber: 0, last: false })).toBe(1)
    expect(nextPage({ pageNumber: 1, last: true })).toBeUndefined()
  })

  it('skips the read without a fetch function', () => {
    expect(typeof pageQuery(undefined).queryFn).toBe('symbol')
  })
})
