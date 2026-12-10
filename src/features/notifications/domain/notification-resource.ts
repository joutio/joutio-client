import type {
  NotificationCategory,
  NotificationEvent,
  NotificationInboxEvent,
  NotificationInboxResponse,
  NotificationPreference,
  NotificationPreferencesResponse,
  NotificationResponse,
} from '../types.js'

/** Clé de la requête `notification` : le destinataire et la notification. */
export const notificationKey = (userId: string, notificationId: string) => `${userId}:${notificationId}`

/**
 * Réducteur de `notification` : la même application que `Notification.apply` côté serveur ; supprimée, elle
 * disparaît.
 */
export function onNotificationEvent(
  notification: NotificationResponse,
  event: NotificationEvent,
): NotificationResponse | null {
  switch (event.type) {
    case 'NotificationCreatedEvent':
      return notification
    case 'NotificationReadEvent':
      return { ...notification, readAt: event.payload.readAt }
    case 'NotificationUnreadEvent':
      return { ...notification, readAt: null }
    case 'NotificationExpiredEvent':
      return { ...notification, expiresAt: event.payload.expiredAt }
    case 'NotificationGameAttachedEvent':
      return { ...notification, gameId: event.payload.gameId }
    case 'NotificationDeletedEvent':
      return null
  }
}

/** Les catégories réglables par le joueur, dans l'ordre de l'écran ; `ACCOUNT` ne se coupe pas. */
export const NOTIFICATION_CATEGORIES: readonly NotificationCategory[] = [
  'FOLLOW',
  'ROOM',
  'REMATCH',
  'QUESTION',
  'ACCOUNT',
]

/** Chaque catégorie et son état, tirés des catégories coupées. */
export const preferencesOf = (preferences: NotificationPreferencesResponse): NotificationPreference[] =>
  NOTIFICATION_CATEGORIES.map((category) => ({ category, enabled: !preferences.disabled.includes(category) }))

/** Réducteur de `notification-inbox` : chaque événement porte la boîte entière. */
export const onNotificationInboxEvent = (
  _inbox: NotificationInboxResponse,
  event: NotificationInboxEvent,
): NotificationInboxResponse => event.payload.inbox
