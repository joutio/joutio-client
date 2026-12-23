import { useCallback, useRef } from 'react'
import { useSubscription } from '../../core/realtime/use-subscription.js'
import { useJoutio } from '../../core/runtime/context.js'
import type { NotificationItem } from './types.js'
import { createNotificationDeduplicator, shouldToast } from './domain/notification-target.js'

export const NOTIFICATIONS_DESTINATION = '/user/queue/notifications'

const parseNotification = (body: string): NotificationItem | undefined => {
  try {
    const item = JSON.parse(body) as Partial<NotificationItem>
    return typeof item.notificationId === 'string' && typeof item.type === 'string'
      ? (item as NotificationItem)
      : undefined
  } catch {
    return undefined
  }
}

/**
 * Les toasts : chaque notification créée pour le joueur arrive assemblée sur sa file, une fois seulement ; `toast` la
 * reçoit si elle mérite d'être annoncée (`shouldToast`), quand `visible` (l'app au premier plan, hors duel). La file ne
 * rejoue rien : une notification manquée se retrouve dans la boîte, relue sur le signal `NOTIFICATIONS`.
 */
export function useNotificationToasts(visible: boolean, toast: (notification: NotificationItem) => void) {
  const { clock } = useJoutio()
  const fresh = useRef(createNotificationDeduplicator()).current
  const onNotification = useCallback(
    (notification: NotificationItem) => {
      if (fresh(notification.notificationId) && shouldToast(notification, visible, clock())) toast(notification)
    },
    [clock, fresh, visible, toast],
  )
  useSubscription(NOTIFICATIONS_DESTINATION, parseNotification, onNotification)
}
