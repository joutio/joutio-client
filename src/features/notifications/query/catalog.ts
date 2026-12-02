import { catalogCommand, catalogResource } from '../../../core/catalog/catalog.js'

/** Pastille non lue : ressource unitaire du joueur, valeur entière à chaque changement de son inbox. */
export const unreadNotificationsQuery = catalogResource('unread-notifications')

export const readNotificationCommand = catalogCommand('read-notification')
export const unreadNotificationCommand = catalogCommand('unread-notification')
export const deleteNotificationCommand = catalogCommand('delete-notification')
export const readAllNotificationsCommand = catalogCommand('read-all-notifications')
export const deleteAllNotificationsCommand = catalogCommand('delete-all-notifications')
export const setNotificationPreferenceCommand = catalogCommand('set-notification-preference')
