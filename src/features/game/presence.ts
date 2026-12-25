import { useCallback, useEffect } from 'react'
import { useAction } from '../../core/action/use-action.js'
import { useConnectionStatus } from '../../core/realtime/use-connection-status.js'
import { roomRefusalOf } from './domain/room-refusal.js'

/**
 * Le joueur est dans le salon tant que l'écran est ouvert : il entre à l'ouverture et à chaque reconnexion (une longue
 * coupure l'en a fait sortir), il sort en quittant l'écran. `refusal` : pourquoi il n'a pas pu entrer ; `retry` réessaie.
 */
export function useRoomPresence(roomId: string) {
  const status = useConnectionStatus()
  const scope = { id: `room-presence:${roomId}` }
  const { mutate: enter, error } = useAction('put', '/api/rooms/{roomId}/presence', { scope, immediate: true })
  const { mutate: leave } = useAction('delete', '/api/rooms/{roomId}/presence', { scope, immediate: true })

  const retry = useCallback(() => enter({ path: { roomId } }), [enter, roomId])
  useEffect(() => {
    if (status === 'online') retry()
  }, [retry, status])
  useEffect(() => () => leave({ path: { roomId } }), [leave, roomId])

  return { refusal: error && roomRefusalOf(error.type), retry }
}
