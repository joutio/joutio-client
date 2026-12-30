import { useCallback, useEffect } from 'react'
import { useAction } from '../../core/action/use-action.js'
import { useConnectionStatus } from '../../core/realtime/use-connection-status.js'
import { roomRefusalOf } from './domain/room-refusal.js'

/** Entre à l'ouverture et à chaque reconnexion (une longue coupure a fait sortir), sort en quittant l'écran ou dès que `active` passe à faux. */
function usePresence(active: boolean, enter: () => void, leave: () => void) {
  const status = useConnectionStatus()
  useEffect(() => {
    if (active && status === 'online') enter()
  }, [active, enter, status])
  useEffect(() => {
    if (active) return leave
  }, [active, leave])
}

/**
 * Le joueur est dans le salon tant que l'écran est ouvert et `active`. `refusal` : pourquoi il n'a pas pu entrer ;
 * `retry` réessaie.
 */
export function useRoomPresence(roomId: string, { active = true }: { active?: boolean } = {}) {
  const scope = { id: `room-presence:${roomId}` }
  const { mutate: put, error } = useAction('put', '/api/rooms/{roomId}/presence', { scope, immediate: true })
  const { mutate: remove } = useAction('delete', '/api/rooms/{roomId}/presence', { scope, immediate: true })

  const enter = useCallback(() => put({ path: { roomId } }), [put, roomId])
  const leave = useCallback(() => remove({ path: { roomId } }), [remove, roomId])
  usePresence(active, enter, leave)

  return { refusal: error && roomRefusalOf(error.type), retry: enter }
}

/**
 * Le joueur regarde le résultat de son duel tant que l'écran est ouvert et `active` : son adversaire le voit
 * (`opponentPresent` de `useResultScreen`). Sans effet contre le bot.
 */
export function useResultPresence(gameId: string, { active = true }: { active?: boolean } = {}) {
  const scope = { id: `result-presence:${gameId}` }
  const { mutate: put } = useAction('put', '/api/games/{gameId}/result/presence', { scope, immediate: true })
  const { mutate: remove } = useAction('delete', '/api/games/{gameId}/result/presence', { scope, immediate: true })

  const enter = useCallback(() => put({ path: { gameId } }), [put, gameId])
  const leave = useCallback(() => remove({ path: { gameId } }), [remove, gameId])
  usePresence(active, enter, leave)
}
