import { onlineManager } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'
import { useJoutio } from '../runtime/context.js'
import type { RealtimeStatus } from './realtime.js'

const watchNetwork = (watcher: () => void) => onlineManager.subscribe(watcher)
const hasNetwork = () => onlineManager.isOnline()

/** L'état de la connexion ; `offline` : l'appareil n'a plus de réseau. */
export function useConnectionStatus(): RealtimeStatus | 'offline' {
  const { realtime } = useJoutio()
  const status = useSyncExternalStore(realtime.watch, realtime.status)
  return useSyncExternalStore(watchNetwork, hasNetwork) ? status : 'offline'
}
