import { useCallback, useState } from 'react'
import { useSubscription } from '../realtime/use-subscription.js'

/** Un état poussé par le canal de jeu : entier, à sa version. */
export interface ChannelState {
  version: number
}

const parseState = <S extends ChannelState>(body: string): S | undefined => {
  try {
    const value = JSON.parse(body) as Partial<S> | null
    return typeof value?.version === 'number' ? (value as S) : undefined
  } catch {
    return undefined
  }
}

/** La plus récente des deux valeurs, par version. */
export const newest = <S extends ChannelState>(read: S | undefined, pushed: S | undefined): S | undefined =>
  !pushed || (read && read.version >= pushed.version) ? read : pushed

/**
 * Le canal d'un écran de partie (`/user/queue/{rooms,matchmakings,games}/{id}`) : s'y abonner vaut présence (salon,
 * recherche). Rend l'état le plus récent entre celui lu avec l'écran et le dernier poussé ; une valeur plus ancienne
 * est ignorée. `destination` absente : aucun abonnement.
 */
export function useChannelState<S extends ChannelState>(
  destination: string | null,
  read: S | undefined,
): S | undefined {
  const [pushed, setPushed] = useState<{ destination: string; state: S } | null>(null)
  const onState = useCallback(
    (state: S) =>
      setPushed((current) =>
        destination && (current?.destination !== destination || current.state.version < state.version)
          ? { destination, state }
          : current,
      ),
    [destination],
  )
  useSubscription(destination, parseState<S>, onState)
  return newest(read, pushed?.destination === destination ? pushed.state : undefined)
}
