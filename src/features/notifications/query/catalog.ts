import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { onNotificationEvent, onNotificationInboxEvent } from '../domain/notification-resource.js'

/** Boîte du joueur (pastille) : non-lues, suivies par les événements de la boîte. */
export const notificationInboxQuery = catalogQuery('notification-inbox', onNotificationInboxEvent)

/** Une notification (clé `notificationKey(joueur, notification)`), suivie après la lecture de sa page. */
export const notificationQuery = catalogQuery('notification', onNotificationEvent)

export const readNotificationCommand = catalogCommand('read-notification')
export const unreadNotificationCommand = catalogCommand('unread-notification')
export const deleteNotificationCommand = catalogCommand('delete-notification')
export const readAllNotificationsCommand = catalogCommand('read-all-notifications')
export const deleteAllNotificationsCommand = catalogCommand('delete-all-notifications')
export const setNotificationPreferenceCommand = catalogCommand('set-notification-preference')
