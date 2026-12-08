import type {
  NotificationEvent,
  NotificationInboxEvent,
  NotificationInboxResponse,
  NotificationResponse,
} from '../types.js'

/** Clé de la requête `notification` : le destinataire et la notification. */
export const notificationKey = (userId: string, notificationId: string) => `${userId}:${notificationId}`

/** Réducteur de `notification` : chaque événement porte la notification entière ; supprimée, elle disparaît. */
export const onNotificationEvent = (_notification: NotificationResponse, event: NotificationEvent) =>
  'notification' in event.payload && event.payload.notification ? event.payload.notification : null

/** Réducteur de `notification-inbox` : chaque événement porte la boîte entière. */
export const onNotificationInboxEvent = (
  _inbox: NotificationInboxResponse,
  event: NotificationInboxEvent,
): NotificationInboxResponse => event.payload.inbox
