import { catalogResource } from '../../../core/catalog/catalog.js'

/** Le profil public au catalogue du BFF (ADR 0002). */
export const profileQuery = catalogResource('profile')

/** La progression publique au catalogue du BFF. */
export const progressionQuery = catalogResource('progression')
export const presenceQuery = catalogResource('presence')
export const playerStatusQuery = catalogResource('player-status')
