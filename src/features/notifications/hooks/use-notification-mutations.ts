import { useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import type { PageResponse } from '../../../core/types/common.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import {
  deleteAllNotificationsCommand,
  deleteNotificationCommand,
  readAllNotificationsCommand,
  readNotificationCommand,
  notificationInboxQuery,
  notificationQuery,
  setNotificationPreferenceCommand,
} from '../query/catalog.js'
import { notificationKey } from '../domain/notification-resource.js'
import { notificationKeys } from '../query/keys.js'
import type { NotificationResponse } from '../types.js'

type Inbox = InfiniteData<PageResponse<NotificationResponse>, number>

/**
 * Commandes de l'inbox (catalogue) : la pastille et la notification, ressources vivantes, changent dès l'envoi (patchs
 * optimistes) ; la page affichée, lue une fois, reçoit l'effet des commandes groupées une fois acceptées.
 */
const editInbox = (client: QueryClient, fn: (items: NotificationResponse[]) => NotificationResponse[]) =>
  client.setQueryData<Inbox>(notificationKeys.list(), (data) =>
    data ? { ...data, pages: data.pages.map((page) => ({ ...page, content: fn(page.content) })) } : data,
  )

/** Le joueur connecté, `null` ou absent hors session : la pastille n'est alors pas touchée. */
type Viewer = string | null | undefined

/** La notification est non lue, d'après sa ressource suivie (patchs compris), sinon d'après la page affichée. */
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

/** Tout lire : la pastille tombe à zéro tout de suite. */
export function useReadAllNotifications(userId: Viewer) {
  const client = useQueryClient()
  const { clock } = useJoutio()
  return useJoutioCommand(readAllNotificationsCommand, {
    optimistic: () => lowerBadge(userId, () => 0),
    accepted: () => {
      const at = new Date(clock()).toISOString()
      editInbox(client, (items) => items.map((item) => (item.readAt === null ? { ...item, readAt: at } : item)))
    },
  })
}

/** Retire une notification (elle sort de la page à son événement) ; une non-lue fait baisser la pastille tout de suite. */
export function useRemoveNotification(userId: Viewer) {
  const client = useQueryClient()
  return useJoutioCommand(deleteNotificationCommand, {
    optimistic: ({ notificationId }) =>
      isUnreadIn(client, userId, notificationId) ? lowerBadge(userId, (count) => count - 1) : [],
  })
}

/** Tout supprimer : la pastille tombe à zéro tout de suite, la boîte se vide à l'acceptation. */
export function useRemoveAllNotifications(userId: Viewer) {
  const client = useQueryClient()
  return useJoutioCommand(deleteAllNotificationsCommand, {
    optimistic: () => lowerBadge(userId, () => 0),
    accepted: () => editInbox(client, () => []),
  })
}

/** Active ou coupe une catégorie de notifications. */
export function useSetNotificationPreference() {
  const client = useQueryClient()
  return useJoutioCommand(setNotificationPreferenceCommand, {
    accepted: ({ category, enabled }) =>
      client.setQueryData(notificationKeys.preferences(), (items) =>
        items?.map((item) => (item.category === category ? { ...item, enabled } : item)),
      ),
  })
}
