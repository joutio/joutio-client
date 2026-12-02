import { useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import type { PageResponse } from '../../../core/types/common.js'
import { useJoutio } from '../../../core/runtime/context.js'
import {
  deleteAllNotificationsCommand,
  deleteNotificationCommand,
  readAllNotificationsCommand,
  readNotificationCommand,
  setNotificationPreferenceCommand,
  unreadNotificationsQuery,
} from '../query/catalog.js'
import { notificationKeys } from '../query/keys.js'
import type { NotificationResponse } from '../types.js'

type Inbox = InfiniteData<PageResponse<NotificationResponse>, number>

/**
 * Commandes de l'inbox (catalogue) : la pastille, ressource vivante, baisse dès l'envoi (patch optimiste) ; la page
 * affichée, REST non vivante, reçoit l'effet de la commande une fois acceptée, sans relecture.
 */
const editInbox = (client: QueryClient, fn: (items: NotificationResponse[]) => NotificationResponse[]) =>
  client.setQueryData<Inbox>(notificationKeys.list(), (data) =>
    data ? { ...data, pages: data.pages.map((page) => ({ ...page, content: fn(page.content) })) } : data,
  )

const isUnreadIn = (client: QueryClient, notificationId: string) =>
  client
    .getQueryData(notificationKeys.list())
    ?.pages.some((page) =>
      page.content.some((item) => item.notificationId === notificationId && item.readAt === null),
    ) ?? false

/** Le joueur connecté, `null` ou absent hors session : la pastille n'est alors pas touchée. */
type Viewer = string | null | undefined

const lowerBadge = (userId: Viewer, by: (count: number) => number) =>
  userId
    ? [optimistic(unreadNotificationsQuery, userId, (unread) => ({ ...unread, count: Math.max(0, by(unread.count)) }))]
    : []

/** Lit une notification : la pastille baisse tout de suite si elle était non lue dans la page affichée. */
export function useReadNotification(userId: Viewer) {
  const client = useQueryClient()
  const { clock } = useJoutio()
  return useJoutioCommand(readNotificationCommand, {
    optimistic: ({ notificationId }) =>
      isUnreadIn(client, notificationId) ? lowerBadge(userId, (count) => count - 1) : [],
    accepted: ({ notificationId }) =>
      editInbox(client, (items) =>
        items.map((item) =>
          item.notificationId === notificationId && item.readAt === null
            ? { ...item, readAt: new Date(clock()).toISOString() }
            : item,
        ),
      ),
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

/** Retire une notification ; une non-lue fait baisser la pastille tout de suite. */
export function useRemoveNotification(userId: Viewer) {
  const client = useQueryClient()
  return useJoutioCommand(deleteNotificationCommand, {
    optimistic: ({ notificationId }) =>
      isUnreadIn(client, notificationId) ? lowerBadge(userId, (count) => count - 1) : [],
    accepted: ({ notificationId }) =>
      editInbox(client, (items) => items.filter((item) => item.notificationId !== notificationId)),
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
