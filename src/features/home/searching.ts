import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { searchingKey, type SearchesSignal } from '../../core/realtime/searching.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useShellScreen } from './screens.js'

declare function setTimeout(callback: () => void, ms: number): unknown
declare function clearTimeout(timer: unknown): void

const pushedOnly = () => Promise.reject<SearchesSignal>(new Error('searches are only pushed by the realtime feed'))

/**
 * Quelqu'un cherche-t-il un adversaire ? L'éclair de la barre. La plus récente de deux valeurs : celle de la coque, lue à chaque
 * connexion, et celle poussée à tous ensuite. Elle s'éteint seule à son heure.
 */
export function useSomeoneSearching(): boolean {
  const { clock } = useJoutio()
  const shell = useShellScreen()
  const pushed = useQuery<SearchesSignal>({ queryKey: searchingKey, queryFn: pushedOnly, enabled: false })
  const latest = pushed.data && pushed.dataUpdatedAt >= shell.dataUpdatedAt ? pushed.data : shell.data
  const until = latest?.searchingUntil ?? null
  const [ended, setEnded] = useState<string | null>(null)
  useEffect(() => {
    if (until === null) return
    const timer = setTimeout(() => setEnded(until), Math.max(0, Date.parse(until) - clock()))
    return () => clearTimeout(timer)
  }, [clock, until])
  return until !== null && until !== ended
}
