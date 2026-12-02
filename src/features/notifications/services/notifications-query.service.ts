import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { PageResponse } from '../../../core/types/common.js'
import type { NotificationPreference, NotificationResponse } from '../types.js'

export const NOTIFICATIONS_PAGE_SIZE = 10

/** Boîte de réception (`/api/notifications`), la plus récente d'abord. */
export async function getNotificationsPage(
  http: HttpClient,
  pageIndex: number,
  signal?: AbortSignalLike,
): Promise<PageResponse<NotificationResponse>> {
  return http.get<PageResponse<NotificationResponse>>('/api/notifications', {
    query: { page: pageIndex, size: NOTIFICATIONS_PAGE_SIZE },
    signal,
  })
}

export async function getNotificationPreferences(
  http: HttpClient,
  signal?: AbortSignalLike,
): Promise<NotificationPreference[]> {
  return http.get<NotificationPreference[]>('/api/notification-preferences', { signal })
}
