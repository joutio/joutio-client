import { useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand, type OptimisticChange } from '../../../core/catalog/use-joutio-command.js'
import type { PageResponse } from '../../../core/types/common.js'
import { meKeys } from '../../me/query/keys.js'
import { cachedRelation } from '../cache/resources.js'
import { relationKey } from '../domain/relation-resource.js'
import { contactKeys } from '../query/keys.js'
import {
  blockPlayerCommand,
  followCountsQuery,
  followPlayerCommand,
  relationQuery,
  unblockPlayerCommand,
  unfollowPlayerCommand,
} from '../query/catalog.js'
import type { ContactsList } from '../types.js'

type Pages = InfiniteData<PageResponse<string>, number>

/**
 * Suivi et blocage (catalogue) : la relation du lecteur et les compteurs, ressources vivantes, changent dès l'envoi
 * (patchs optimistes) ; les listes de personnes affichées, pages REST relues à l'ouverture, reçoivent l'effet une fois
 * la commande acceptée.
 */
const relationChange = (meId: string, userId: string, fields: { following?: boolean; blocked?: boolean }) => {
  const key = relationKey(meId, userId)
  return key ? [optimistic(relationQuery, key, (relation) => ({ ...relation, ...fields }))] : []
}

const countsChange = (userId: string, delta: { following?: number; followers?: number }): OptimisticChange =>
  optimistic(followCountsQuery, userId, (counts) => ({
    ...counts,
    following: Math.max(0, counts.following + (delta.following ?? 0)),
    followers: Math.max(0, counts.followers + (delta.followers ?? 0)),
  }))

/** Change les listes `direction` de `ownerId` affichées. */
function editLists(
  client: QueryClient,
  ownerId: string,
  directions: readonly ContactsList['direction'][],
  edit: (ids: string[]) => string[],
) {
  client.getQueriesData<Pages>({ queryKey: contactKeys.lists() }).forEach(([key, data]) => {
    const list = contactKeys.listOf(key)
    if (!data || list.userId !== ownerId || !directions.includes(list.direction)) return
    client.setQueryData<Pages>(key, {
      ...data,
      pages: data.pages.map((page, index) => ({ ...page, content: index === 0 ? edit(page.content) : page.content })),
    })
  })
}

const without = (userId: string) => (ids: string[]) => ids.filter((id) => id !== userId)

/** Suivre un joueur (`{ userId }`) : il entre en tête de mes abonnements affichés. */
export function useFollowPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(followPlayerCommand, {
    optimistic: ({ userId }) =>
      cachedRelation(client, meId, userId)?.following
        ? []
        : [
            ...relationChange(meId, userId, { following: true }),
            countsChange(userId, { followers: 1 }),
            countsChange(meId, { following: 1 }),
          ],
    accepted: ({ userId }) => editLists(client, meId, ['following'], (ids) => [userId, ...without(userId)(ids)]),
  })
}

/** Ne plus suivre un joueur (`{ userId }`). */
export function useUnfollowPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(unfollowPlayerCommand, {
    optimistic: ({ userId }) =>
      cachedRelation(client, meId, userId)?.following === false
        ? []
        : [
            ...relationChange(meId, userId, { following: false }),
            countsChange(userId, { followers: -1 }),
            countsChange(meId, { following: -1 }),
          ],
    accepted: ({ userId }) => editLists(client, meId, ['following'], without(userId)),
  })
}

/**
 * Bloquer un joueur (`{ userId }`) : relation bloquée et non suivie tout de suite ; le serveur retire les suivis dans
 * les deux sens, les compteurs suivent par leurs ressources. Le joueur sort de mes listes affichées ; la liste des
 * bloqués est relue à son ouverture.
 */
export function useBlockPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(blockPlayerCommand, {
    optimistic: ({ userId }) => relationChange(meId, userId, { blocked: true, following: false }),
    accepted: ({ userId }) => editLists(client, meId, ['following', 'followers'], without(userId)),
  })
}

/** Débloquer un joueur (`{ userId }`) : il sort de la liste des bloqués affichée. */
export function useUnblockPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(unblockPlayerCommand, {
    optimistic: ({ userId }) => relationChange(meId, userId, { blocked: false }),
    accepted: ({ userId }) =>
      client.setQueryData(meKeys.blocked(), (blocks) => blocks?.filter((block) => block.blockedId !== userId)),
  })
}
