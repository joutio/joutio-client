import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { roomKeys } from '../../rooms/query/keys.js'
import { onNotificationEvent, onNotificationInboxEvent } from '../domain/notification-resource.js'
import { notificationKeys } from './keys.js'

/**
 * Boîte du joueur (pastille) : non-lues, suivies par les événements de la boîte. Une notification reçue ou retirée fait
 * relire la page de l'inbox, et les salles du joueur (un défi reçu entre dans l'onglet Défis).
 */
export const notificationInboxQuery = catalogQuery('notification-inbox', onNotificationInboxEvent, {
  invalidates: (userId) => [{ queryKey: notificationKeys.list() }, { queryKey: roomKeys.mine(userId) }],
})

/** Une notification (clé `notificationKey(joueur, notification)`), suivie après la lecture de sa page. */
export const notificationQuery = catalogQuery('notification', onNotificationEvent)

export const readNotificationCommand = catalogCommand('read-notification')
export const unreadNotificationCommand = catalogCommand('unread-notification')
export const deleteNotificationCommand = catalogCommand('delete-notification')
export const readAllNotificationsCommand = catalogCommand('read-all-notifications')
export const deleteAllNotificationsCommand = catalogCommand('delete-all-notifications')
export const enableNotificationCategoryCommand = catalogCommand('enable-notification-category')
export const disableNotificationCategoryCommand = catalogCommand('disable-notification-category')
