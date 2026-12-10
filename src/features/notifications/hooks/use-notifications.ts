import { useFollowedValues } from '../../../core/catalog/use-followed-values.js'
import { pagesStatusOf } from '../../../core/query/status.js'
import { infiniteQueryOptions, queryOptions, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useCallback, useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { pageQuery } from '../../../core/query/pages.js'
import { parseEnvelope } from '../../../core/realtime/use-subscription.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { readCatalog } from '../../../core/catalog/read-catalog.js'
import { notificationKey, preferencesOf } from '../domain/notification-resource.js'
import { notificationInboxQuery, notificationQuery } from '../query/catalog.js'
import { notificationKeys } from '../query/keys.js'
import type { NotificationResponse, PushedNotification } from '../types.js'

const NOTIFICATIONS_PAGE_SIZE = 10

const notificationQueries = {
  list: (http: HttpClient) =>
    infiniteQueryOptions({
      queryKey: notificationKeys.list(),
      ...pageQuery((page, signal) =>
        readCatalog(http, 'notifications', { page, size: NOTIFICATIONS_PAGE_SIZE }, signal),
      ),
      ...READ_ON_OPEN,
    }),
  preferences: (http: HttpClient) =>
    queryOptions({
      queryKey: notificationKeys.preferences(),
      queryFn: ({ signal }) => readCatalog(http, 'notification-preferences', {}, signal),
      ...READ_ON_OPEN,
    }),
}

/**
 * Boîte de réception de `userId`, paginée : pages lues une fois à l'ouverture de l'écran, puis chaque notification
 * suivie par sa requête `notification` (lue, non lue, expirée ; supprimée, elle sort de la page).
 */
export function useNotifications(userId: string | null | undefined) {
  const { http } = useJoutio()
  const pages = useInfiniteQuery(notificationQueries.list(http))
  const snapshots = useMemo(() => pages.data?.pages.flatMap((page) => page.content) ?? [], [pages.data])
  const keyOf = useCallback(
    (notification: NotificationResponse) => notificationKey(userId ?? '', notification.notificationId),
    [userId],
  )
  const followed = useFollowedValues(notificationQuery, userId ? snapshots : undefined, keyOf)
  const data = useMemo<typeof pages.data>(() => {
    if (!pages.data || !followed) return pages.data
    const current = new Map(snapshots.map((item, index) => [item.notificationId, followed[index]]))
    return {
      ...pages.data,
      pages: pages.data.pages.map((page) => ({
        ...page,
        content: page.content.flatMap((item) => {
          const notification = current.get(item.notificationId)
          return notification ? [notification] : []
        }),
      })),
    }
  }, [pages.data, snapshots, followed])
  return { data, ...pagesStatusOf(pages) }
}

/** Pastille non lue de la cloche : la boîte (`notification-inbox`) du joueur connecté, `unread`. */
export function useUnreadCount(userId: string | null | undefined) {
  return useJoutioQuery(notificationInboxQuery, userId)
}

/** Préférences de notification du joueur, relues à l'ouverture. */
export function useNotificationPreferences() {
  const { http } = useJoutio()
  return useQuery({ ...notificationQueries.preferences(http), select: preferencesOf })
}

/**
 * Notification poussée sur `/topic/notifications/{userId}` : le fait de création brut, acteur compris ;
 * `undefined` si illisible.
 */
export function readPushedNotification(body: string): PushedNotification | undefined {
  const notification = parseEnvelope(body) as Partial<PushedNotification> | undefined
  return notification?.notificationId && notification.type ? (notification as PushedNotification) : undefined
}
