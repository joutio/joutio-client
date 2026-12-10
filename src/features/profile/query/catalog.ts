import { catalogQuery } from '../../../core/catalog/catalog.js'
import { profileKeys } from './keys.js'

/** Le profil public au catalogue du BFF (ADR 0002). */
export const profileQuery = catalogQuery('profile')

/**
 * La progression publique au catalogue du BFF : duels (Elo, bilan) et badges. Chaque partie finie change le bilan des
 * duels : toutes les lectures du profil du joueur en cache (historique, titres, sujets joués, activité, badges,
 * face-à-face) sont relues.
 */
export const duelProgressQuery = catalogQuery('duel-progress', {
  invalidates: (userId) => [{ queryKey: profileKeys.all(userId) }],
})
export const badgeProgressQuery = catalogQuery('badge-progress')
/** Présence : statut `ONLINE`, `IN_GAME` ou `OFFLINE`, tenu par ses passages de statut. */
export const presenceQuery = catalogQuery('presence')
export const userStatusQuery = catalogQuery('user-status')
