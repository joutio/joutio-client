import type { Schema } from '../../core/api/types.js'

/** Compte : entrée, embarquement, notifications, réglages ([écrans](docs/api/ecrans.md#compte)). */
export type SessionScreen = Schema<'SessionScreen'>
export type PremiumItem = Schema<'PremiumItem'>
export type NotificationsScreen = Schema<'NotificationsScreen'>
export type NotificationItem = Schema<'NotificationItem'>
export type NotificationType = NotificationItem['type']
export type SettingsScreen = Schema<'SettingsScreen'>
export type NotificationCategory = SettingsScreen['disabledNotificationCategories'][number]
export type BlockedPlayersScreen = Schema<'BlockedPlayersScreen'>
export type ContentNoticeReceipt = Schema<'ContentNoticeReceipt'>
export type UploadedMedia = Schema<'UploadedMedia'>
