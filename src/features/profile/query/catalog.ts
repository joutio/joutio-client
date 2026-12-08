import { catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import { onUserStatusEvent } from '../domain/player-resources.js'
import { onProfileEvent } from '../domain/profile-resource.js'
import { onBadgeProgressEvent, onDuelProgressEvent } from '../domain/progression-resource.js'

/** Le profil public au catalogue du BFF (ADR 0002). */
export const profileQuery = catalogQuery('profile', onProfileEvent)

/** La progression publique au catalogue du BFF : duels (Elo, bilan) et badges. */
export const duelProgressQuery = catalogQuery('duel-progress', onDuelProgressEvent)
export const badgeProgressQuery = catalogQuery('badge-progress', onBadgeProgressEvent)
/** Présence, hors event store : valeur entière. */
export const presenceQuery = catalogResource('presence')
export const userStatusQuery = catalogQuery('user-status', onUserStatusEvent)
