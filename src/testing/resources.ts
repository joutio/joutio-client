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

/** Un suivi de test de `followerId` vers `followedId`. */
export const follow = (followerId: string, followedId: string, followed = true) => ({
  followId: `${followerId}:${followedId}`,
  followerId,
  followedId,
  followed,
  changedAt: '2026-12-01T10:00:00Z',
  version: 1,
})

/** Un blocage de test de `blockerId` vers `blockedId`. */
export const block = (blockerId: string, blockedId: string, blocked = true) => ({
  blockId: `${blockerId}:${blockedId}`,
  blockerId,
  blockedId,
  blocked,
  changedAt: '2026-12-01T10:00:00Z',
  version: 1,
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
