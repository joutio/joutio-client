import { catalogCommand, catalogResource } from '../../../core/catalog/catalog.js'

/** Les compteurs d'abonnements et la relation du lecteur au catalogue du BFF (ADR 0002). */
export const followCountsQuery = catalogResource('follow-counts')
export const relationQuery = catalogResource('relation')

export const followPlayerCommand = catalogCommand('follow-player')
export const unfollowPlayerCommand = catalogCommand('unfollow-player')
export const blockPlayerCommand = catalogCommand('block-player')
export const unblockPlayerCommand = catalogCommand('unblock-player')
