import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { PageResponse } from '../../../core/types/common.js'
import type { ContactDirection, FollowPage } from '../types.js'

export const CONTACTS_PAGE_SIZE = 20

/** Une page d'abonnements ou d'abonnés (`/api/profiles/{id}/following|followers`), en page d'ids. */
export async function getContactsPage(
  http: HttpClient,
  userId: string,
  direction: ContactDirection,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<PageResponse<string>> {
  const page = await http.get<FollowPage>(`/api/profiles/${segment(userId)}/${direction}`, {
    query: { page: pageIndex, size: CONTACTS_PAGE_SIZE },
    signal,
  })
  const totalPages = Math.ceil(page.total / page.size)
  return {
    content: page.userIds,
    page: page.page,
    size: page.size,
    totalElements: page.total,
    totalPages,
    first: page.page === 0,
    last: page.page + 1 >= totalPages,
  }
}
