import { useEffect } from 'react'
import { useJoutio } from '../../core/runtime/context.js'
import type { NotificationItem } from './types.js'
import { shouldToast } from './domain/notification-target.js'

/**
 * Les toasts : chaque notification créée pour le joueur arrive assemblée sur sa file ; `toast` la reçoit si elle mérite
 * d'être annoncée (`shouldToast`), quand `visible` (l'app au premier plan, hors duel). La file ne rejoue rien : une
 * notification manquée se retrouve dans la boîte, relue sur le signal `NOTIFICATIONS`.
 */
export function useNotificationToasts(visible: boolean, toast: (notification: NotificationItem) => void) {
  const { clock, realtime } = useJoutio()
  useEffect(
    () =>
      realtime.listen('notifications', (notification) => {
        if (shouldToast(notification, visible, clock())) toast(notification)
      }),
    [clock, realtime, toast, visible],
  )
}
