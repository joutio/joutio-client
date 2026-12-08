import type { QueryClient } from '@tanstack/react-query'
import type { JoutioQuery, QueryEvent } from '../../../core/catalog/catalog.js'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { pairKey } from '../domain/relation-resource.js'
import { playerFollowQuery } from '../query/catalog.js'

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

/** Le suivi du lecteur vers un joueur, tel que le cache le tient. */
export const cachedFollow = (client: QueryClient, viewerId: string, targetId: string) =>
  cachedResource(client, playerFollowQuery, pairKey(viewerId, targetId))
