import { catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import { onUserStatusEvent } from '../domain/player-resources.js'
import { onProfileEvent } from '../domain/profile-resource.js'
import { onBadgeProgressEvent, onDuelProgressEvent } from '../domain/progression-resource.js'
import { profileKeys } from './keys.js'

/** Le profil public au catalogue du BFF (ADR 0002). */
export const profileQuery = catalogQuery('profile', onProfileEvent)

/**
 * La progression publique au catalogue du BFF : duels (Elo, bilan) et badges. Chaque partie finie change le bilan des
 * duels : toutes les lectures du profil du joueur en cache (historique, titres, sujets joués, activité, badges,
 * face-à-face) sont relues.
 */
export const duelProgressQuery = catalogQuery('duel-progress', onDuelProgressEvent, {
  invalidates: (userId) => [{ queryKey: profileKeys.all(userId) }],
})
export const badgeProgressQuery = catalogQuery('badge-progress', onBadgeProgressEvent)
/** Présence, hors event store : valeur entière. */
export const presenceQuery = catalogResource('presence')
export const userStatusQuery = catalogQuery('user-status', onUserStatusEvent)
