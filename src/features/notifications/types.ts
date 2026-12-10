import type { ReadResult } from '../../core/catalog/catalog.js'
import type { QueryPayload } from '../../core/catalog/catalog.js'

/** `REMATCH` : défi reçu depuis le résultat d'une partie ; `ACCOUNT` : obligatoire, jamais réglable. */
export type NotificationCategory = 'FOLLOW' | 'ROOM' | 'REMATCH' | 'QUESTION' | 'ACCOUNT'

/** La création d'une notification, poussée sur `/topic/notifications/{userId}` ; `actor` : l'acteur figé. */
export interface PushedNotification extends Pick<
  NotificationResponse,
  | 'notificationId'
  | 'recipientId'
  | 'type'
  | 'sourceId'
  | 'topicId'
  | 'gameId'
  | 'topicUnpublishReason'
  | 'expiresAt'
  | 'createdAt'
> {
  actor: { playerId: string; pseudonym: string | null } | null
}

/** Une catégorie et son état, pour l'écran des préférences (`preferencesOf`). */
export interface NotificationPreference {
  category: NotificationCategory
  enabled: boolean
}

/** Lecture `notification-preferences` : les catégories coupées. */
export type NotificationPreferencesResponse = ReadResult<'notification-preferences'>

/**
 * Notification personnelle (`notification`, clé `joueur:notificationId`, record `Notification` du service) : lue par
 * page de la lecture `notifications`, puis suivie par sa requête ; poussée telle quelle, sans enveloppe, sur
 * `/topic/notifications/{userId}` à sa création.
 */
export type NotificationResponse = QueryPayload<'notification'>

/** Boîte du joueur (`notification-inbox`) : nombre de non-lues. */
export type NotificationInboxResponse = QueryPayload<'notification-inbox'>
