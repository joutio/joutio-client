import { infiniteQueryOptions, queryOptions, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { pageQuery } from '../../../core/query/pages.js'
import { parseEnvelope } from '../../../core/realtime/use-subscription.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { notificationKey, preferencesOf } from '../domain/notification-resource.js'
import { notificationInboxQuery, notificationQuery } from '../query/catalog.js'
import { notificationKeys } from '../query/keys.js'
import { getNotificationPreferences, getNotificationsPage } from '../services/notifications-query.service.js'
import type { NotificationResponse, PushedNotification } from '../types.js'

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

/**
 * Boîte de réception de `userId`, paginée : pages lues une fois à l'ouverture de l'écran, puis chaque notification
 * suivie par sa requête `notification` (lue, non lue, expirée ; supprimée, elle sort de la page).
 */
export function useNotifications(userId: string | null | undefined) {
  const { http } = useJoutio()
  const pages = useInfiniteQuery(notificationQueries.list(http))
  const snapshots = useMemo(() => pages.data?.pages.flatMap((page) => page.content) ?? [], [pages.data])
  const keys = useMemo(
    () => (userId ? snapshots.map((item) => notificationKey(userId, item.notificationId)) : []),
    [snapshots, userId],
  )
  const initial = (key: string) => {
    const notification = snapshots.find((item) => userId && notificationKey(userId, item.notificationId) === key)
    return notification && { query: notificationQuery.name, key, version: notification.version, payload: notification }
  }
  const items = useJoutioQueries(notificationQuery, keys, { initial })
  const data = useMemo<typeof pages.data>(() => {
    if (!pages.data || !userId) return pages.data
    const followed = new Map(items.map((item) => [item.key, item.data]))
    const current = (item: NotificationResponse) => {
      const value = followed.get(notificationKey(userId, item.notificationId))
      return value === undefined ? item : value
    }
    return {
      ...pages.data,
      pages: pages.data.pages.map((page) => ({
        ...page,
        content: page.content.flatMap((item) => {
          const value = current(item)
          return value ? [value] : []
        }),
      })),
    }
  }, [pages.data, items, userId])
  return {
    data,
    isPending: pages.isPending,
    isSuccess: pages.isSuccess,
    isError: pages.isError,
    isFetching: pages.isFetching,
    isRefetching: pages.isRefetching,
    refetch: pages.refetch,
    hasNextPage: pages.hasNextPage,
    isFetchingNextPage: pages.isFetchingNextPage,
    isFetchNextPageError: pages.isFetchNextPageError,
    fetchNextPage: pages.fetchNextPage,
  }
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
 * Notification poussée sur `/topic/notifications/{userId}` : le fait `NotificationCreatedEvent` brut, acteur compris ;
 * `undefined` si illisible.
 */
export function readPushedNotification(body: string): PushedNotification | undefined {
  const notification = parseEnvelope(body) as Partial<PushedNotification> | undefined
  return notification?.notificationId && notification.type ? (notification as PushedNotification) : undefined
}
