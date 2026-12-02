import type { QueryClient } from '@tanstack/react-query'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../core/catalog/use-joutio-query.js'

/** Pose la valeur d'une ressource du catalogue en cache, comme après sa lecture. */
export function seedResource<Payload>(client: QueryClient, name: string, key: string, payload: Payload, version = 1) {
  client.setQueryData<QueryEntry<Payload>>(queryEntryKey(name, key), {
    value: { query: name, key, version, payload },
    patches: [],
  })
}

/** La valeur visible d'une ressource en cache, patchs optimistes compris. */
export function visibleResource<Payload>(client: QueryClient, name: string, key: string): Payload | null | undefined {
  const entry = client.getQueryData<QueryEntry<Payload>>(queryEntryKey(name, key))
  return entry ? selectQueryPayload(entry) : undefined
}

/** Une relation de test, vue par `viewerId`. */
export const relation = (
  viewerId: string,
  targetId: string,
  fields: { following?: boolean; blocked?: boolean } = {},
) => ({
  viewerId,
  targetId,
  following: false,
  blocked: false,
  blockedBy: false,
  version: 1,
  ...fields,
})

/** Un profil public de test. */
export const publicProfile = (userId: string, pseudonym: string) => ({
  userId,
  pseudonym,
  avatarOptions: null,
  country: null,
  bio: null,
  bannerUrl: null,
  equippedTitle: null,
  version: 1,
})
