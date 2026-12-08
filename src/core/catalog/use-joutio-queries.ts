import { useQueries, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import type { AbortSignalLike } from '../http.js'
import { useJoutio } from '../runtime/context.js'
import type { JoutioQuery, QueryEvent, QueryValue } from './catalog.js'
import {
  parseQueryMessage,
  queryDestination,
  queryEntryKey,
  readQueryEntry,
  receiveQueryMessage,
  selectQueryPayload,
  type QueryEntry,
} from './use-joutio-query.js'

/** Une ressource lue par `useJoutioQueries` : `undefined` tant qu'elle n'est pas lue, `null` si elle n'existe pas. */
export interface QueryItem<Payload> {
  readonly key: string
  readonly data: Payload | null | undefined
}

export interface JoutioQueriesOptions<Payload> {
  /**
   * Valeur de départ d'une clé encore absente du cache, sans lecture : l'élément d'une liste du propriétaire, à sa
   * version. L'abonnement pousse ensuite la valeur courante (le BFF la rejoue au nouvel abonné) et les événements.
   */
  readonly initial?: (key: string) => QueryValue<Payload> | undefined
}

/**
 * Plusieurs ressources d'une même requête du catalogue (les éléments d'une liste), chacune tenue comme par
 * `useJoutioQuery` : abonnée, puis lue si elle n'a ni valeur en cache ni valeur de départ. Les abonnements suivent
 * l'ensemble des clés : une clé qui arrive s'abonne, une clé qui part se désabonne, les autres restent.
 */
export function useJoutioQueries<Payload, Event extends QueryEvent>(
  query: JoutioQuery<Payload, Event>,
  keys: readonly string[],
  options: JoutioQueriesOptions<Payload> = {},
): readonly QueryItem<Payload>[] {
  const { http, realtime } = useJoutio()
  const client = useQueryClient()
  const queryRef = useRef(query)
  useEffect(() => {
    queryRef.current = query
  })
  const early = useRef(new Map<string, Event[]>())
  const earlyOf = useCallback((key: string) => {
    const known = early.current.get(key)
    if (known) return known
    const created: Event[] = []
    early.current.set(key, created)
    return created
  }, [])
  const unique = useMemo(() => [...new Set(keys)].sort(), [keys])
  const signature = unique.join('\n')
  const subscriptions = useRef(new Map<string, () => void>())

  useEffect(() => {
    const wanted = new Set(signature ? signature.split('\n') : [])
    for (const [key, unsubscribe] of subscriptions.current) {
      if (wanted.has(key)) continue
      unsubscribe()
      subscriptions.current.delete(key)
      early.current.delete(key)
    }
    for (const key of wanted) {
      if (subscriptions.current.has(key)) continue
      const queryKey = queryEntryKey(query.name, key)
      const parse = parseQueryMessage(query.name, key)<Payload>
      let connected = false
      subscriptions.current.set(
        key,
        realtime.subscribe(
          queryDestination(query.name, key),
          (message) => {
            const parsed = parse(message.body)
            if (parsed !== undefined) receiveQueryMessage(client, queryRef.current, queryKey, parsed, earlyOf(key))
          },
          () => {
            if (connected) void client.refetchQueries({ queryKey, exact: true })
            connected = true
          },
        ),
      )
    }
  }, [realtime, client, query.name, signature, earlyOf])

  useEffect(() => {
    const current = subscriptions.current
    return () => {
      current.forEach((unsubscribe) => unsubscribe())
      current.clear()
    }
  }, [realtime, client, query.name])

  return useQueries({
    queries: keys.map((key) => {
      // La clé est construite par `queryEntryKey` depuis `query.name` et `key` : la règle ne peut pas le voir.
      const initial = options.initial?.(key)
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      return {
        queryKey: queryEntryKey(query.name, key),
        queryFn: ({ signal }: { signal: AbortSignalLike }) =>
          readQueryEntry(http, client, queryRef.current, key, earlyOf(key), signal),
        initialData: initial satisfies QueryEntry<Payload> | undefined,
        select: (entry: QueryEntry<Payload>) => selectQueryPayload(entry),
      }
    }),
    combine: (results): readonly QueryItem<Payload>[] =>
      results.map((result, index) => ({ key: keys[index] ?? '', data: result.data as Payload | null | undefined })),
  })
}
