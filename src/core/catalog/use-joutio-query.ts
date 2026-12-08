import { skipToken, useQuery, useQueryClient, type QueryClient, type QueryKey } from '@tanstack/react-query'
import { useCallback, useEffect, useRef } from 'react'
import { segment, type AbortSignalLike, type HttpClient } from '../http.js'
import { useSubscription } from '../realtime/use-subscription.js'
import { useJoutio } from '../runtime/context.js'
import type { JoutioQuery, QueryEvent, QueryValue } from './catalog.js'

/** Problème du BFF pour une ressource qui n'existe pas encore. */
export const QUERY_NOT_FOUND = 'urn:joutio:bff:query:notFound'

/**
 * Entrée du cache d'une requête : sa valeur servie, à sa version ; `null` si le serveur ne connaît pas la ressource,
 * `payload` à `null` si un événement l'a supprimée. Un changement optimiste y est écrit tel quel, sans toucher à la
 * version : l'événement suivant du serveur le remplace.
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

/** Applique les événements plus récents que la valeur, par version croissante. */
export function applyEvents<Payload, Event extends QueryEvent>(
  query: JoutioQuery<Payload, Event>,
  value: QueryValue<Payload | null>,
  events: readonly Event[],
): QueryValue<Payload | null> {
  return [...events]
    .sort((a, b) => a.version - b.version)
    .reduce(
      (current, event) =>
        event.version > current.version
          ? {
              ...current,
              version: event.version,
              payload: current.payload === null ? null : query.reduce(current.payload, event),
            }
          : current,
      value,
    )
}

/**
 * La plus récente des deux valeurs ; à version égale, celle du serveur l'emporte : elle remplace un changement optimiste
 * que la commande n'a pas produit (commande refusée, relue).
 */
const newer = <Payload>(
  current: QueryValue<Payload | null> | null | undefined,
  next: QueryValue<Payload | null> | null,
) => (next === null || (current != null && current.version > next.version) ? (current ?? null) : next)

/** Trame d'une destination de requête : valeur complète ou événement. */
export type QueryMessage<Payload> = QueryValue<Payload> | QueryEvent

/** Lit une trame de cette requête et de cette clé ; `undefined` si elle est illisible ou d'une autre ressource. */
export const parseQueryMessage =
  (name: string, key: string) =>
  <Payload>(body: string): QueryMessage<Payload> | undefined => {
    try {
      const value = JSON.parse(body) as Partial<QueryEvent> | null
      return value?.query === name && value.key === key && typeof value.version === 'number'
        ? (value as QueryMessage<Payload>)
        : undefined
    } catch {
      return undefined
    }
  }

const isEvent = (message: QueryMessage<unknown>): message is QueryEvent => 'type' in message

/** Écrit une valeur dans l'entrée de la requête si elle est plus récente que la détenue. */
export const writeQueryValue = <Payload>(client: QueryClient, queryKey: QueryKey, value: QueryValue<Payload | null>) =>
  client.setQueryData<QueryEntry<Payload>>(queryKey, (entry) => newer(entry, value))

/** Rend périmées les lectures qu'un changement de la ressource touche (`invalidates` de la requête). */
const invalidateFor = <Payload, Event extends QueryEvent>(
  client: QueryClient,
  query: JoutioQuery<Payload, Event>,
  key: string,
  event?: Event,
) => query.invalidates?.(key, event).forEach((filters) => void client.invalidateQueries(filters))

/**
 * Applique une trame reçue sur la destination d'une requête : une valeur complète remplace la détenue si elle n'est pas
 * plus ancienne ; un événement est appliqué par le réducteur, ou mis de côté dans `early` tant que la valeur n'est pas
 * lue. Un changement d'une ressource déjà lue rend périmées les lectures qu'il touche (`invalidates`).
 */
export function receiveQueryMessage<Payload, Event extends QueryEvent>(
  client: QueryClient,
  query: JoutioQuery<Payload, Event>,
  queryKey: QueryKey,
  message: QueryMessage<Payload>,
  early: Event[],
) {
  const entry = client.getQueryData<QueryEntry<Payload>>(queryKey)
  const changed = entry === null || (entry !== undefined && message.version > entry.version)
  if (!isEvent(message)) {
    writeQueryValue(client, queryKey, message)
    if (changed) invalidateFor(client, query, message.key)
    return
  }
  const event = message as Event
  if (!entry) {
    early.push(event)
    // Ressource lue mais encore inconnue : son premier événement dit qu'elle existe, elle est relue.
    if (entry === null) void client.refetchQueries({ queryKey, exact: true })
  } else {
    writeQueryValue(client, queryKey, applyEvents(query, entry, [event]))
  }
  if (changed) invalidateFor(client, query, event.key, event)
}

/**
 * Lit la valeur d'une requête, applique les événements reçus pendant la lecture (`early`, purgé de ceux appliqués), et
 * garde la valeur poussée pendant la lecture si elle est plus récente.
 */
export async function readQueryEntry<Payload, Event extends QueryEvent>(
  http: HttpClient,
  client: QueryClient,
  query: JoutioQuery<Payload, Event>,
  key: string,
  early: Event[],
  signal?: AbortSignalLike,
): Promise<QueryEntry<Payload>> {
  const first = await readQueryValue<Payload>(http, query.name, key, signal)
  // Des événements sont arrivés pendant la lecture d'une ressource encore inconnue : elle existe désormais.
  const read = first === null && early.length > 0 ? await readQueryValue<Payload>(http, query.name, key, signal) : first
  const caught = read === null ? null : applyEvents(query, read, early)
  if (caught !== null) early.splice(0, early.length, ...early.filter((event) => event.version > caught.version))
  // Le cache est relu après la lecture : une valeur poussée pendant celle-ci l'emporte si elle est plus récente.
  return newer(client.getQueryData<QueryEntry<Payload>>(queryEntryKey(query.name, key)), caught)
}

/** La valeur de la ressource, changements optimistes compris ; `null` si elle n'existe pas. */
export const selectQueryPayload = <Payload>(entry: QueryEntry<Payload>): Payload | null => entry?.payload ?? null

/**
 * Une ressource du catalogue du BFF (ADR 0002) : sa valeur, tenue à jour par ses événements, sans jamais la relire.
 *
 * 1. L'abonnement à `/topic/queries/<requête>/{key}` s'ouvre **avant** la lecture `GET /api/queries/<requête>/{key}`.
 * 2. Un événement reçu avant la valeur est mis de côté, puis appliqué s'il est plus récent qu'elle. Un événement d'une
 *    ressource encore inconnue (lue `null`) la fait relire : elle vient d'être créée.
 * 3. Ensuite, chaque événement de version supérieure est appliqué par le réducteur de la feature (`query.reduce`) ; une
 *    valeur complète poussée (ouverture de la requête sur un pod, réouverture) remplace la détenue si elle est plus
 *    récente. Les versions peuvent sauter : aucune contiguïté n'est exigée.
 * 4. À la reconnexion du transport, la valeur est relue (même fusion par version).
 * 5. Une commande (`useJoutioCommand`) écrit son changement optimiste dans la valeur ; l'événement qu'elle produit le
 *    remplace par l'état du serveur.
 * 6. Un changement reçu rend périmées les lectures qu'il touche (`invalidates` de la requête).
 *
 * Renvoie le `payload` (la valeur servie par le service), `null` si la ressource n'existe pas encore.
 */
export function useJoutioQuery<Payload, Event extends QueryEvent>(
  query: JoutioQuery<Payload, Event>,
  key: string | null | undefined,
) {
  const { http } = useJoutio()
  const client = useQueryClient()
  const queryKey = queryEntryKey(query.name, key)
  const early = useRef<Event[]>([])
  const queryRef = useRef(query)
  useEffect(() => {
    queryRef.current = query
  })

  const receive = useCallback(
    (message: QueryMessage<Payload>) => receiveQueryMessage(client, queryRef.current, queryKey, message, early.current),
    // La clé de cache est recréée à chaque rendu ; son contenu suit `query.name` et `key`.
    [client, query.name, key],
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
    queryFn: key
      ? ({ signal }) => readQueryEntry(http, client, queryRef.current, key, early.current, signal)
      : skipToken,
    select: selectQueryPayload<Payload>,
  })
}
