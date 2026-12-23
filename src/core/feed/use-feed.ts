import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { useSubscription } from '../realtime/use-subscription.js'
import { SCREENS } from '../screen/keys.js'
import { parseSignal, triggeredBy, triggersOf, type FeedSignal } from './signals.js'

export const FEED_DESTINATION = '/user/queue/feed'

/**
 * Le fil personnel, monté une fois par l'app connectée : chaque signal fait relire les écrans qu'il concerne (ceux
 * qui sont visibles ; les autres se relisent à leur retour). Le fil ne rejoue rien : une reconnexion relit tous les
 * écrans.
 */
export function useFeed() {
  const queryClient = useQueryClient()
  const onSignal = useCallback(
    (signal: FeedSignal) =>
      queryClient.invalidateQueries({
        queryKey: [SCREENS],
        predicate: (query) => triggersOf(query).some((trigger) => triggeredBy(trigger, signal)),
      }),
    [queryClient],
  )
  const onReconnect = useCallback(() => queryClient.invalidateQueries({ queryKey: [SCREENS] }), [queryClient])
  useSubscription(FEED_DESTINATION, parseSignal, onSignal, onReconnect)
}
