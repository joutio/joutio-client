/** `REMATCH` : défi reçu depuis le résultat d'une partie ; `ACCOUNT` : obligatoire, jamais réglable. */
export type NotificationCategory = 'FOLLOW' | 'ROOM' | 'REMATCH' | 'QUESTION' | 'ACCOUNT'

/** `GET /api/notification-preferences`. */
export interface NotificationPreference {
  category: NotificationCategory
  enabled: boolean
}

/**
 * Notification personnelle (`NotificationResponse` du service), lue par page sur `/api/notifications` et poussée telle
 * quelle, sans enveloppe, sur `/topic/notifications/{userId}` à sa création.
 */
export interface NotificationResponse {
  notificationId: string
  type:
    | 'FOLLOW'
    | 'CHALLENGE_RECEIVED'
    | 'CHALLENGE_DECLINED'
    | 'ROOM_ACCEPTED'
    | 'WIZZ'
    | 'QUESTION_REPORTED'
    | 'TOPIC_DRAFTED'
    | 'ACCOUNT_SUSPENDED'
  /** Masqué (`null`) pour un `QUESTION_REPORTED`. */
  actorId: string | null
  /** Défi (`CHALLENGE_*`), salle (`ROOM_ACCEPTED`)… */
  sourceId: string | null
  topicId: string | null
  /** Partie d'origine : présent sur un `CHALLENGE_RECEIVED`, c'est une revanche. */
  gameId: string | null
  expiresAt: string | null
  readAt: string | null
  createdAt: string
}
