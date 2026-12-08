import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Compte système qui joue le bot (`JoutioConstants.SYSTEM_USER_ID`) : identité minimale sur sa fiche. */
export const SYSTEM_USER_ID = '0ada9a20-2198-4014-9ed0-57d0cc82fb42'

/** La présence d'un joueur (`presence`, player) : `ONLINE`, `IN_GAME` ou `OFFLINE`, en valeur entière. */
export type PresenceResponse = QueryPayload<'presence'>
/**
 * Ce que les autres voient du compte d'un joueur (`user-status`, identity) : suspendu, Premium ; `null` sans statut
 * (compte supprimé).
 */
export type UserStatusResponse = QueryPayload<'user-status'>
export type UserStatusEvent = QueryEventOf<'user-status'>

/** Réducteur de `user-status` : l'état entier à chaque changement, `null` à la suppression du compte. */
export const onUserStatusEvent = (_status: UserStatusResponse, event: UserStatusEvent): UserStatusResponse | null =>
  event.type === 'UserStatusChangedEvent' ? event.payload.userStatus : null

/** Suspendu à l'instant `now` : une suspension temporaire échue ne compte plus. */
export const isSuspendedAt = (status: UserStatusResponse, now: number) =>
  status.status === 'SUSPENDED' && (status.suspendedUntil == null || Date.parse(status.suspendedUntil) > now)

/** Premium à l'instant `now` : droit accordé, non échu, compte actif. */
export const isPremiumAt = (status: UserStatusResponse, now: number) =>
  status.premium && status.status === 'ACTIVE' && (status.premiumUntil == null || Date.parse(status.premiumUntil) > now)
