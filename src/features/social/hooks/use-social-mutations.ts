import { useQueryClient } from '@tanstack/react-query'
import { optimistic, useJoutioCommand, type OptimisticChange } from '../../../core/catalog/use-joutio-command.js'
import { cachedFollow } from '../cache/resources.js'
import { pairKey } from '../domain/relation-resource.js'
import {
  blockPlayerCommand,
  followPlayerCommand,
  playerBlockQuery,
  playerFollowQuery,
  playerPopularityQuery,
  unblockPlayerCommand,
  unfollowPlayerCommand,
} from '../query/catalog.js'

/**
 * Suivi et blocage (catalogue) : le suivi, le blocage et la popularité changent dès l'envoi (sauf sur une ressource
 * jamais lue ou jamais créée), puis leurs événements, qui portent l'état entier, les remplacent. Les listes de personnes
 * et les bloqués sont relus par les requêtes de ces ressources (`invalidates`).
 */
const followChange = (meId: string, userId: string, followed: boolean) => {
  const key = pairKey(meId, userId)
  return key ? [optimistic(playerFollowQuery, key, (follow) => ({ ...follow, followed }))] : []
}

const blockChange = (meId: string, userId: string, blocked: boolean) => {
  const key = pairKey(meId, userId)
  return key ? [optimistic(playerBlockQuery, key, (block) => ({ ...block, blocked }))] : []
}

const countsChange = (userId: string, delta: { following?: number; followers?: number }): OptimisticChange =>
  optimistic(playerPopularityQuery, userId, (counts) => ({
    ...counts,
    following: Math.max(0, counts.following + (delta.following ?? 0)),
    followers: Math.max(0, counts.followers + (delta.followers ?? 0)),
  }))

/** Suivre un joueur (`{ userId }`). */
export function useFollowPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(followPlayerCommand, {
    optimistic: ({ userId }) =>
      cachedFollow(client, meId, userId)?.followed
        ? []
        : [
            ...followChange(meId, userId, true),
            countsChange(userId, { followers: 1 }),
            countsChange(meId, { following: 1 }),
          ],
  })
}

/** Ne plus suivre un joueur (`{ userId }`). */
export function useUnfollowPlayer(meId: string) {
  const client = useQueryClient()
  return useJoutioCommand(unfollowPlayerCommand, {
    optimistic: ({ userId }) =>
      cachedFollow(client, meId, userId)?.followed === false
        ? []
        : [
            ...followChange(meId, userId, false),
            countsChange(userId, { followers: -1 }),
            countsChange(meId, { following: -1 }),
          ],
  })
}

/**
 * Bloquer un joueur (`{ userId }`) : bloqué et non suivi tout de suite ; le serveur retire les suivis dans
 * les deux sens, les compteurs suivent par leurs ressources.
 */
export function useBlockPlayer(meId: string) {
  return useJoutioCommand(blockPlayerCommand, {
    optimistic: ({ userId }) => [...blockChange(meId, userId, true), ...followChange(meId, userId, false)],
  })
}

/** Débloquer un joueur (`{ userId }`). */
export function useUnblockPlayer(meId: string) {
  return useJoutioCommand(unblockPlayerCommand, {
    optimistic: ({ userId }) => blockChange(meId, userId, false),
  })
}
