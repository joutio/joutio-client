import { skipToken, useQuery, useQueryClient, type QueryClient, type QueryKey } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import { segment, type AbortSignalLike, type HttpClient } from '../http.js'
import { useSubscription } from '../realtime/use-subscription.js'
import { useJoutio } from '../runtime/context.js'
import type { JoutioQuery, QueryValue } from './catalog.js'

/** Problème du BFF pour une ressource qui n'existe pas encore. */
export const QUERY_NOT_FOUND = 'urn:joutio:bff:query:notFound'

/**
 * Entrée du cache d'une requête : sa valeur servie, à sa version ; `null` si le serveur ne connaît pas la ressource,
 * `payload` à `null` si elle a été supprimée. Un changement optimiste y est écrit tel quel, sans toucher à la
 * version : la valeur suivante du serveur le remplace.
 */
export type QueryEntry<Payload> = QueryValue<Payload | null> | null

/** Clé de cache d'une requête du catalogue. */
export const queryEntryKey = (name: string, key: string | null | undefined): QueryKey => ['joutio-query', name, key]

/** Préfixe des clés de cache de toutes les ressources d'une requête. */
export const queryEntriesKey = (name: string): QueryKey => ['joutio-query', name]

/** Destination STOMP d'une requête. */
export const queryDestination = (name: string, key: string) => `/topic/queries/${name}/${key}`

/** Lecture REST de la valeur ; `null` si la ressource n'existe pas encore. */
export async function readQueryValue<Payload>(
  http: HttpClient,
  name: string,
  key: string,
  signal?: AbortSignalLike,
): Promise<QueryValue<Payload> | null> {
  try {
    return await http.get<QueryValue<Payload>>(`/api/queries/${segment(name)}/${segment(key)}`, { signal })
  } catch (error) {
    if ((error as { type?: string } | null)?.type === QUERY_NOT_FOUND) return null
    throw error
  }
}

/**
 * La plus récente des deux valeurs ; à version égale, celle du serveur l'emporte : elle remplace un changement optimiste
 * que la commande n'a pas produit (commande refusée, relue).
 */
const newer = <Payload>(
  current: QueryValue<Payload | null> | null | undefined,
  next: QueryValue<Payload | null> | null,
) => (next === null || (current != null && current.version > next.version) ? (current ?? null) : next)

/** Lit une trame de cette requête et de cette clé ; `undefined` si elle est illisible ou d'une autre ressource. */
export const parseQueryMessage =
  (name: string, key: string) =>
  <Payload>(body: string): QueryValue<Payload | null> | undefined => {
    try {
      const value = JSON.parse(body) as Partial<QueryValue<Payload | null>> | null
      return value?.query === name && value.key === key && typeof value.version === 'number'
        ? (value as QueryValue<Payload | null>)
        : undefined
    } catch {
      return undefined
    }
  }

/** Écrit une valeur dans l'entrée de la requête si elle est plus récente que la détenue. */
export const writeQueryValue = <Payload>(client: QueryClient, queryKey: QueryKey, value: QueryValue<Payload | null>) =>
  client.setQueryData<QueryEntry<Payload>>(queryKey, (entry) => newer(entry, value))

/** Rend périmées les lectures qu'un changement de la ressource touche (`invalidates` de la requête). */
const invalidateFor = <Payload>(client: QueryClient, query: JoutioQuery<Payload>, key: string) =>
  query.invalidates?.(key).forEach((filters) => void client.invalidateQueries(filters))

/**
 * Applique une valeur reçue sur la destination d'une requête : elle remplace la détenue si elle n'est pas plus
 * ancienne. Un changement d'une ressource déjà lue rend périmées les lectures qu'il touche (`invalidates`).
 */
export function receiveQueryValue<Payload>(
  client: QueryClient,
  query: JoutioQuery<Payload>,
  queryKey: QueryKey,
  value: QueryValue<Payload | null>,
) {
  const entry = client.getQueryData<QueryEntry<Payload>>(queryKey)
  const changed = entry === null || (entry !== undefined && value.version > entry.version)
  writeQueryValue(client, queryKey, value)
  if (changed) invalidateFor(client, query, value.key)
}

/** Lit la valeur d'une requête et garde la valeur poussée pendant la lecture si elle est plus récente. */
export async function readQueryEntry<Payload>(
  http: HttpClient,
  client: QueryClient,
  query: JoutioQuery<Payload>,
  key: string,
  signal?: AbortSignalLike,
): Promise<QueryEntry<Payload>> {
  const read = await readQueryValue<Payload>(http, query.name, key, signal)
  // Le cache est relu après la lecture : une valeur poussée pendant celle-ci l'emporte si elle est plus récente.
  const held = client.getQueryData<QueryEntry<Payload>>(queryEntryKey(query.name, key))
  // Une relecture (reconnexion) qui trouve un changement manqué périme les mêmes lectures qu'une valeur poussée.
  const missed = held !== undefined && read !== null && (held === null || read.version > held.version)
  if (missed) invalidateFor(client, query, key)
  return newer(held, read)
}

/** La valeur de la ressource, changements optimistes compris ; `null` si elle n'existe pas. */
export const selectQueryPayload = <Payload>(entry: QueryEntry<Payload>): Payload | null => entry?.payload ?? null

/**
 * Une ressource du catalogue du BFF (ADR 0002) : sa valeur, tenue à jour par les valeurs poussées.
 *
 * 1. L'abonnement à `/topic/queries/<requête>/{key}` s'ouvre **avant** la lecture `GET /api/queries/<requête>/{key}`.
 * 2. Chaque valeur poussée remplace la détenue si sa version n'est pas plus ancienne ; une valeur vide dit que la
 *    ressource a été supprimée. Les versions peuvent sauter : aucune contiguïté n'est exigée.
 * 3. À la reconnexion du transport, la valeur est relue (même fusion par version).
 * 4. Une commande (`useJoutioCommand`) écrit son changement optimiste dans la valeur ; la valeur qu'elle produit le
 *    remplace par l'état du serveur.
 * 5. Un changement, reçu ou découvert à la relecture, rend périmées les lectures qu'il touche (`invalidates`).
 *
 * Renvoie le `payload` (la valeur servie par le service), `null` si la ressource n'existe pas.
 */
export function useJoutioQuery<Payload>(query: JoutioQuery<Payload>, key: string | null | undefined) {
  const { http } = useJoutio()
  const client = useQueryClient()
  const queryKey = useMemo(() => queryEntryKey(query.name, key), [query.name, key])
  const queryRef = useRef(query)
  useEffect(() => {
    queryRef.current = query
  })

  const receive = useCallback(
    (value: QueryValue<Payload | null>) => receiveQueryValue(client, queryRef.current, queryKey, value),
    [client, queryKey],
  )

  useSubscription(
    key ? queryDestination(query.name, key) : null,
    key ? parseQueryMessage(query.name, key)<Payload> : () => undefined,
    receive,
    () => void client.refetchQueries({ queryKey, exact: true }),
  )

  // La clé est construite par `queryEntryKey` depuis `query.name` et `key` : la règle ne peut pas le voir.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  return useQuery({
    queryKey,
    queryFn: key ? ({ signal }) => readQueryEntry(http, client, queryRef.current, key, signal) : skipToken,
    select: selectQueryPayload<Payload>,
  })
}
