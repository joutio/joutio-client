import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { NotificationPreferencesResponse, NotificationResponse } from '../types.js'

export const NOTIFICATIONS_PAGE_SIZE = 10

/** Boîte de réception (`/api/notifications`), la plus récente d'abord. */
export async function getNotificationsPage(
  http: HttpClient,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<SearchResponse<NotificationResponse>> {
  return http.get<SearchResponse<NotificationResponse>>('/api/notifications', {
    query: { page: pageIndex, size: NOTIFICATIONS_PAGE_SIZE },
    signal,
  })
}

export async function getNotificationPreferences(
  http: HttpClient,
  signal?: AbortSignalLike,
): Promise<NotificationPreferencesResponse> {
  return http.get<NotificationPreferencesResponse>('/api/notification-preferences', { signal })
}
