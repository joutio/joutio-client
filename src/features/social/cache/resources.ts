import type { QueryClient } from '@tanstack/react-query'
import type { JoutioQuery, QueryEvent } from '../../../core/catalog/catalog.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { relationKey } from '../domain/relation-resource.js'
import { relationQuery } from '../query/catalog.js'

/** La valeur visible d'une ressource en cache (patchs compris), `undefined` si elle n'y est pas. */
export function cachedResource<Payload, Event extends QueryEvent>(
  client: QueryClient,
  query: JoutioQuery<Payload, Event>,
  key: string | undefined,
): Payload | null | undefined {
  if (!key) return undefined
  const entry = client.getQueryData<QueryEntry<Payload>>(queryEntryKey(query.name, key))
  return entry ? selectQueryPayload(entry) : undefined
}

/** La relation du lecteur vers un joueur, telle que le cache la tient. */
export const cachedRelation = (client: QueryClient, viewerId: string, targetId: string) =>
  cachedResource(client, relationQuery, relationKey(viewerId, targetId))
