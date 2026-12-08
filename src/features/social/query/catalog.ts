import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { onPlayerPopularityEvent } from '../domain/player-popularity-resource.js'
import { onPlayerBlockEvent, onPlayerFollowEvent } from '../domain/relation-resource.js'

/** La popularité, les suivis et les blocages au catalogue du BFF (ADR 0002). */
export const playerPopularityQuery = catalogQuery('player-popularity', onPlayerPopularityEvent)
export const playerFollowQuery = catalogQuery('player-follow', onPlayerFollowEvent)
export const playerBlockQuery = catalogQuery('player-block', onPlayerBlockEvent)

export const followPlayerCommand = catalogCommand('follow-player')
export const unfollowPlayerCommand = catalogCommand('unfollow-player')
export const blockPlayerCommand = catalogCommand('block-player')
export const unblockPlayerCommand = catalogCommand('unblock-player')
