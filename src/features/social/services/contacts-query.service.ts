import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { PlayerFollowResponse } from '../domain/relation-resource.js'
import type { ContactDirection } from '../types.js'

export const CONTACTS_PAGE_SIZE = 20

/**
 * Une page d'abonnements ou d'abonnés (`/api/profiles/{id}/following|followers`, suivis `PlayerFollow` de player), en
 * page d'ids : les joueurs suivis, ou ceux qui suivent.
 */
export async function getContactsPage(
  http: HttpClient,
  userId: string,
  direction: ContactDirection,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<SearchResponse<string>> {
  const page = await http.get<SearchResponse<NonNullable<PlayerFollowResponse>>>(
    `/api/profiles/${segment(userId)}/${direction}`,
    {
      query: { page: pageIndex, size: CONTACTS_PAGE_SIZE },
      signal,
    },
  )
  const content = page.content.map((follow) => (direction === 'following' ? follow.followedId : follow.followerId))
  return { ...page, content }
}
