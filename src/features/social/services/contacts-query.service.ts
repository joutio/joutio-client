import { readCatalog } from '../../../core/catalog/read-catalog.js'
import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { ContactDirection } from '../types.js'

export const CONTACTS_PAGE_SIZE = 20

/**
 * Une page d'abonnements ou d'abonnés (lectures `following` et `followers`, suivis `PlayerFollow` de player), en
 * page d'ids : les joueurs suivis, ou ceux qui suivent.
 */
export async function getContactsPage(
  http: HttpClient,
  userId: string,
  direction: ContactDirection,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<SearchResponse<string>> {
  const page = await readCatalog(http, direction, { userId, page: pageIndex, size: CONTACTS_PAGE_SIZE }, signal)
  const content = page.content.map((follow) => (direction === 'following' ? follow.followedId : follow.followerId))
  return { ...page, content }
}
