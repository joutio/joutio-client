import type { NotificationCategory, NotificationPreference, NotificationPreferencesResponse } from '../types.js'

/** Clé de la requête `notification` : le destinataire et la notification. */
export const notificationKey = (userId: string, notificationId: string) => `${userId}:${notificationId}`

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
