import { useQueryClient, type QueryClient } from '@tanstack/react-query'
import {
  optimistic,
  optimisticPage,
  sending,
  useJoutioCommand,
  useJoutioSend,
} from '../../../core/catalog/use-joutio-command.js'
import {
  queryEntriesKey,
  queryEntryKey,
  selectQueryPayload,
  type QueryEntry,
} from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import {
  deleteAllNotificationsCommand,
  deleteNotificationCommand,
  readAllNotificationsCommand,
  readNotificationCommand,
  notificationInboxQuery,
  notificationQuery,
  disableNotificationCategoryCommand,
  enableNotificationCategoryCommand,
} from '../query/catalog.js'
import { notificationKey } from '../domain/notification-resource.js'
import { notificationKeys } from '../query/keys.js'
import type { NotificationPreference, NotificationResponse } from '../types.js'

/**
 * Commandes de l'inbox (catalogue) : la pastille et les notifications, ressources vivantes, changent dès l'envoi ; leurs
 * valeurs poussées les remplacent par l'état du serveur, et la page est relue par `notification-inbox` (`invalidates`).
 */

/** Le joueur connecté, `null` ou absent hors session : la pastille n'est alors pas touchée. */
type Viewer = string | null | undefined

/** La notification est non lue, d'après sa ressource suivie (changements optimistes compris), sinon d'après la page affichée. */
const isUnreadIn = (client: QueryClient, userId: Viewer, notificationId: string) => {
  const entry = userId
    ? client.getQueryData<QueryEntry<NotificationResponse>>(
        queryEntryKey(notificationQuery.name, notificationKey(userId, notificationId)),
      )
    : undefined
  if (entry) return selectQueryPayload(entry)?.readAt === null
  return (
    client
      .getQueryData(notificationKeys.list())
      ?.pages.some((page) =>
        page.content.some((item) => item.notificationId === notificationId && item.readAt === null),
      ) ?? false
  )
}

const lowerBadge = (userId: Viewer, by: (count: number) => number) =>
  userId
    ? [optimistic(notificationInboxQuery, userId, (inbox) => ({ ...inbox, unread: Math.max(0, by(inbox.unread)) }))]
    : []

const markRead = (userId: Viewer, notificationId: string, at: string) =>
  userId
    ? [
        optimistic(notificationQuery, notificationKey(userId, notificationId), (notification) => ({
          ...notification,
          readAt: notification.readAt ?? at,
        })),
      ]
    : []

/** Lit une notification : elle passe lue et la pastille baisse tout de suite si elle était non lue dans la page. */
export function useReadNotification(userId: Viewer) {
  const client = useQueryClient()
  const { clock } = useJoutio()
  return useJoutioCommand(readNotificationCommand, {
    optimistic: ({ notificationId }) => [
      ...markRead(userId, notificationId, new Date(clock()).toISOString()),
      ...(isUnreadIn(client, userId, notificationId) ? lowerBadge(userId, (count) => count - 1) : []),
    ],
  })
}

/** Les clés des notifications non lues de `userId` en cache. */
const unreadInCache = (client: QueryClient, userId: string) =>
  client
    .getQueriesData<QueryEntry<NotificationResponse>>({ queryKey: queryEntriesKey(notificationQuery.name) })
    .flatMap(([queryKey, entry]) => {
      const key = queryKey[2]
      return typeof key === 'string' && key.startsWith(`${userId}:`) && entry?.payload?.readAt === null ? [key] : []
    })

/** Tout lire : la pastille tombe à zéro et les notifications affichées passent lues tout de suite. */
export function useReadAllNotifications(userId: Viewer) {
  const client = useQueryClient()
  const { clock } = useJoutio()
  return useJoutioCommand(readAllNotificationsCommand, {
    optimistic: () => {
      if (!userId) return []
      const at = new Date(clock()).toISOString()
      return [
        ...lowerBadge(userId, () => 0),
        ...unreadInCache(client, userId).map((key) =>
          optimistic(notificationQuery, key, (notification) => ({
            ...notification,
            readAt: notification.readAt ?? at,
          })),
        ),
      ]
    },
  })
}

/** Retire une notification (elle sort de la page à sa suppression) ; une non-lue fait baisser la pastille tout de suite. */
export function useRemoveNotification(userId: Viewer) {
  const client = useQueryClient()
  return useJoutioCommand(deleteNotificationCommand, {
    optimistic: ({ notificationId }) =>
      isUnreadIn(client, userId, notificationId) ? lowerBadge(userId, (count) => count - 1) : [],
  })
}

/** Tout supprimer : la pastille tombe à zéro et la page affichée se vide tout de suite. */
export function useRemoveAllNotifications(userId: Viewer) {
  return useJoutioCommand(deleteAllNotificationsCommand, {
    optimistic: () => [
      ...lowerBadge(userId, () => 0),
      optimisticPage(notificationKeys.list(), (data) => ({
        ...data,
        pages: data.pages.map((page) => ({ ...page, content: [] })),
      })),
    ],
  })
}

/**
 * Active (`enable-notification-category`) ou coupe (`disable-notification-category`) une catégorie, tout de suite
 * dans les préférences affichées.
 */
export function useSetNotificationPreference() {
  return useJoutioSend(
    ({ category, enabled }: NotificationPreference) =>
      enabled
        ? sending(enableNotificationCategoryCommand, { category })
        : sending(disableNotificationCategoryCommand, { category }),
    {
      optimistic: ({ category, enabled }) => [
        optimisticPage(notificationKeys.preferences(), (preferences) => ({
          ...preferences,
          disabled: enabled
            ? preferences.disabled.filter((disabled) => disabled !== category)
            : [...preferences.disabled.filter((disabled) => disabled !== category), category],
        })),
      ],
    },
  )
}
