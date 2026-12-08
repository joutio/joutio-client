import type { InvalidateQueryFilters } from '@tanstack/react-query'
import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { meKeys } from '../../me/query/keys.js'
import { onPlayerPopularityEvent } from '../domain/player-popularity-resource.js'
import { onPlayerBlockEvent, onPlayerFollowEvent } from '../domain/relation-resource.js'
import { contactKeys } from './keys.js'

/** Les listes de personnes en cache (abonnés, abonnements) des joueurs `userIds`. */
const contactListsOf = (...userIds: string[]): InvalidateQueryFilters => ({
  queryKey: contactKeys.lists(),
  predicate: (query) => {
    const owner = contactKeys.listOf(query.queryKey).userId
    return owner !== undefined && userIds.includes(owner)
  },
})

/** Les deux joueurs d'une clé `a:b`. */
const pair = (key: string) => key.split(':')

/**
 * La popularité, les suivis et les blocages au catalogue du BFF (ADR 0002). Un changement fait relire les listes de
 * personnes des joueurs concernés, et les bloqués pour un blocage.
 */
export const playerPopularityQuery = catalogQuery('player-popularity', onPlayerPopularityEvent, {
  invalidates: (userId) => [contactListsOf(userId)],
})
export const playerFollowQuery = catalogQuery('player-follow', onPlayerFollowEvent, {
  invalidates: (key) => [contactListsOf(...pair(key))],
})
export const playerBlockQuery = catalogQuery('player-block', onPlayerBlockEvent, {
  invalidates: (key) => [contactListsOf(...pair(key)), { queryKey: meKeys.blocked() }],
})

export const followPlayerCommand = catalogCommand('follow-player')
export const unfollowPlayerCommand = catalogCommand('unfollow-player')
export const blockPlayerCommand = catalogCommand('block-player')
export const unblockPlayerCommand = catalogCommand('unblock-player')
