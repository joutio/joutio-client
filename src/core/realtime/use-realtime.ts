import { onlineManager, useQueryClient, type Query, type QueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { afterPendingShown } from '../action/hold.js'
import type { Schema } from '../api/types.js'
import { SEARCHES, triggeredBy, triggersOf } from '../feed/signals.js'
import { useJoutio } from '../runtime/context.js'
import { SCREENS } from '../screen/keys.js'
import { duelStateKey, newestState } from './duel-state.js'
import { searchingKey, type SearchesSignal } from './searching.js'
import { useConnectionStatus } from './use-connection-status.js'

/** Relit des écrans à partir de maintenant : une lecture déjà partie a pu précéder le changement, elle est abandonnée. */
async function reread(queryClient: QueryClient, concerned?: (query: Query) => boolean) {
  const screens = { queryKey: [SCREENS], predicate: concerned }
  await queryClient.cancelQueries(screens)
  await queryClient.invalidateQueries(screens)
}

/**
 * Le temps réel de l'app connectée, monté une fois. La connexion est ouverte tant que l'app est au premier plan, ou en arrière-plan avec `background`. Un
 * signal relit les écrans qu'il concerne (après la durée minimale d'une action en cours) ; un état de duel est gardé pour l'arène, et le nombre de joueurs qui attendent, pour l'éclair. Le serveur ne rejoue rien : à chaque
 * connexion, la première comprise, les écrans affichés se relisent.
 */
export function useRealtime({
  background = false,
}: {
  /** La garder ouverte app cachée : le web n'a que cette connexion pour prévenir le joueur. */ background?: boolean
} = {}) {
  const { realtime, useAppVisible } = useJoutio()
  const queryClient = useQueryClient()
  const visible = useAppVisible()
  const status = useConnectionStatus()
  const connected = visible || background

  useEffect(() => {
    if (!connected) return
    realtime.open()
    return realtime.close
  }, [connected, realtime])

  useEffect(() => onlineManager.subscribe((online) => online && realtime.restart()), [realtime])

  useEffect(() => {
    if (status === 'online') void reread(queryClient)
  }, [queryClient, status])

  useEffect(
    () =>
      realtime.listen('feed', (signal) => {
        afterPendingShown(queryClient, () => {
          void reread(queryClient, (query) => triggersOf(query).some((trigger) => triggeredBy(trigger, signal)))
        })
      }),
    [queryClient, realtime],
  )

  useEffect(
    () =>
      realtime.listen('games', (state) => {
        queryClient.setQueryData<Schema<'DuelState'>>(duelStateKey(state.gameId), (known) => newestState(known, state))
      }),
    [queryClient, realtime],
  )

  useEffect(
    () =>
      realtime.listen('searches', (searches) => {
        queryClient.setQueryData<SearchesSignal>(searchingKey, searches)
        void reread(queryClient, (query) => triggersOf(query).includes(SEARCHES))
      }),
    [queryClient, realtime],
  )
}
