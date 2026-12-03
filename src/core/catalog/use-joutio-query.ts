import { skipToken, useQuery, useQueryClient, type QueryClient, type QueryKey } from '@tanstack/react-query'
import { useCallback, useEffect, useRef } from 'react'
import { segment, type AbortSignalLike, type HttpClient } from '../http.js'
import { useSubscription } from '../realtime/use-subscription.js'
import { useJoutio } from '../runtime/context.js'
import type { JoutioQuery, QueryEvent, QueryValue } from './catalog.js'

/** Problème du BFF pour une ressource qui n'existe pas encore. */
export const QUERY_NOT_FOUND = 'urn:joutio:bff:query:notFound'

/** Patch optimiste d'une commande en cours, superposé à la valeur du serveur (`useJoutioCommand`). */
export interface QueryPatch<Payload> {
  readonly id: number
  readonly apply: (payload: Payload) => Payload
  /** Retiré quand la valeur du serveur atteint cette version ; `null` tant que la commande n'a pas répondu. */
  readonly until: number | null
}

/** Entrée du cache d'une requête : la valeur du serveur et les patchs optimistes en cours. */
export interface QueryEntry<Payload> {
  /** `null` : ressource inconnue du serveur ; `payload` à `null` : supprimée par un événement. */
  readonly value: QueryValue<Payload | null> | null
  readonly patches: readonly QueryPatch<Payload>[]
}

/** Clé de cache d'une requête du catalogue. */
export const queryEntryKey = (name: string, key: string | null | undefined): QueryKey => ['joutio-query', name, key]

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

/** Retire les patchs que la valeur du serveur a atteints. */
export const prune = <Payload>(entry: QueryEntry<Payload>): QueryEntry<Payload> => {
  const version = entry.value?.version
  if (version === undefined) return entry
  const patches = entry.patches.filter((patch) => patch.until === null || patch.until > version)
  return patches.length === entry.patches.length ? entry : { ...entry, patches }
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

/** La plus récente des deux valeurs ; à version égale, celle détenue reste. */
const newer = <Payload>(
  current: QueryValue<Payload | null> | null | undefined,
  next: QueryValue<Payload | null> | null,
) => (next === null || (current != null && current.version >= next.version) ? (current ?? null) : next)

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
  client.setQueryData<QueryEntry<Payload>>(queryKey, (entry) =>
    prune({ value: newer(entry?.value, value), patches: entry?.patches ?? [] }),
  )

/**
 * Applique une trame reçue sur la destination d'une requête : une valeur complète remplace la détenue si elle est plus
 * récente ; un événement est appliqué par le réducteur, ou mis de côté dans `early` tant que la valeur n'est pas lue.
 */
export function receiveQueryMessage<Payload, Event extends QueryEvent>(
  client: QueryClient,
  query: JoutioQuery<Payload, Event>,
  queryKey: QueryKey,
  message: QueryMessage<Payload>,
  early: Event[],
) {
  if (!isEvent(message)) {
    writeQueryValue(client, queryKey, message)
    return
  }
  const entry = client.getQueryData<QueryEntry<Payload>>(queryKey)
  if (!entry?.value) {
    early.push(message as Event)
    // Ressource lue mais encore inconnue : son premier événement dit qu'elle existe, elle est relue.
    if (entry) void client.refetchQueries({ queryKey, exact: true })
    return
  }
  writeQueryValue(client, queryKey, applyEvents(query, entry.value, [message as Event]))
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
  const entry = client.getQueryData<QueryEntry<Payload>>(queryEntryKey(query.name, key))
  return prune({ value: newer(entry?.value, caught), patches: entry?.patches ?? [] })
}

/** La valeur visible : celle du serveur, sous les patchs optimistes en cours ; `null` si la ressource n'existe pas. */
export const selectQueryPayload = <Payload>(entry: QueryEntry<Payload>): Payload | null =>
  entry.value?.payload == null
    ? null
    : entry.patches.reduce<Payload>((payload, patch) => patch.apply(payload), entry.value.payload)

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
 * 5. Les patchs optimistes des commandes en cours (`useJoutioCommand`) sont superposés à la valeur, jusqu'à ce qu'elle
 *    atteigne la version de leur commande.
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
