import type { QueryEventOf, QueryPayload } from '../../core/catalog/catalog.js'

/** `REMATCH` : défi reçu depuis le résultat d'une partie ; `ACCOUNT` : obligatoire, jamais réglable. */
export type NotificationCategory = 'FOLLOW' | 'ROOM' | 'REMATCH' | 'QUESTION' | 'ACCOUNT'

/** `GET /api/notification-preferences`. */
export interface NotificationPreference {
  category: NotificationCategory
  enabled: boolean
}

/**
 * Notification personnelle (`notification`, clé `joueur:notificationId`, record `Notification` du service) : lue par
 * page sur `/api/notifications`, puis suivie par sa requête ; poussée telle quelle, sans enveloppe, sur
 * `/topic/notifications/{userId}` à sa création.
 */
export type NotificationResponse = QueryPayload<'notification'>
export type NotificationEvent = QueryEventOf<'notification'>

/** Boîte du joueur (`notification-inbox`) : nombre de non-lues. */
export type NotificationInboxResponse = QueryPayload<'notification-inbox'>
export type NotificationInboxEvent = QueryEventOf<'notification-inbox'>
