import { infiniteQueryOptions, queryOptions, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { pageQuery } from '../../../core/query/pages.js'
import { parseEnvelope } from '../../../core/realtime/use-subscription.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { unreadNotificationsQuery } from '../query/catalog.js'
import { notificationKeys } from '../query/keys.js'
import { getNotificationPreferences, getNotificationsPage } from '../services/notifications-query.service.js'
import type { NotificationResponse } from '../types.js'

export const notificationQueries = {
  list: (http: HttpClient) =>
    infiniteQueryOptions({
      queryKey: notificationKeys.list(),
      ...pageQuery((page, signal) => getNotificationsPage(http, page, signal)),
      ...READ_ON_OPEN,
    }),
  preferences: (http: HttpClient) =>
    queryOptions({
      queryKey: notificationKeys.preferences(),
      queryFn: ({ signal }) => getNotificationPreferences(http, signal),
      ...READ_ON_OPEN,
    }),
}

/** Boîte de réception, paginée : page REST non vivante, relue à chaque ouverture de l'écran. */
export function useNotifications() {
  const { http } = useJoutio()
  return useInfiniteQuery(notificationQueries.list(http))
}

/** Pastille non lue de la cloche : ressource vivante `unread-notifications` du joueur connecté. */
export function useUnreadCount(userId: string | null | undefined) {
  return useJoutioQuery(unreadNotificationsQuery, userId)
}

/** Préférences de notification du joueur, relues à l'ouverture. */
export function useNotificationPreferences() {
  const { http } = useJoutio()
  return useQuery(notificationQueries.preferences(http))
}

/** Notification poussée sur `/topic/notifications/{userId}` (le `NotificationResponse` brut), `undefined` si illisible. */
export function readPushedNotification(body: string): NotificationResponse | undefined {
  const notification = parseEnvelope(body) as Partial<NotificationResponse> | undefined
  return notification?.notificationId && notification.type ? (notification as NotificationResponse) : undefined
}
