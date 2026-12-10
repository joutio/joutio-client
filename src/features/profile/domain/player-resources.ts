import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Compte système qui joue le bot (`JoutioConstants.SYSTEM_USER_ID`) : identité minimale sur sa fiche. */
export const SYSTEM_USER_ID = '0ada9a20-2198-4014-9ed0-57d0cc82fb42'

/** La présence d'un joueur (`presence`, player) : `ONLINE`, `IN_GAME` ou `OFFLINE`, en valeur entière. */
export type PresenceResponse = QueryPayload<'presence'>
export type PresenceEvent = QueryEventOf<'presence'>

/** Réducteur de `presence` : la même application que `PlayerPresence.apply` côté serveur, un passage de statut. */
export function onPresenceEvent(presence: PresenceResponse, event: PresenceEvent): PresenceResponse {
  switch (event.type) {
    case 'PlayerWentOnlineEvent':
    case 'PlayerWentOutOfGameEvent':
      return { ...presence, status: 'ONLINE', lastSeenAt: event.payload.at }
    case 'PlayerWentInGameEvent':
      return { ...presence, status: 'IN_GAME', lastSeenAt: event.payload.at }
    case 'PlayerWentOfflineEvent':
      return { ...presence, status: 'OFFLINE', lastSeenAt: event.payload.at }
  }
}
/**
 * Ce que les autres voient du compte d'un joueur (`user-status`, identity) : suspendu, Premium ; `null` sans statut
 * (compte supprimé).
 */
export type UserStatusResponse = QueryPayload<'user-status'>
export type UserStatusEvent = QueryEventOf<'user-status'>

/**
 * Réducteur de `user-status` : la part publique de chaque fait du compte, comme `UserProjection` côté serveur ;
 * `null` à la suppression du compte.
 */
export function onUserStatusEvent(status: UserStatusResponse, event: UserStatusEvent): UserStatusResponse | null {
  switch (event.type) {
    case 'UserStatusCreatedEvent':
      return status
    case 'UserStatusSuspendedEvent':
      return { ...status, status: 'SUSPENDED', suspendedUntil: event.payload.suspendedUntil }
    case 'UserStatusReinstatedEvent':
      return { ...status, status: 'ACTIVE', suspendedUntil: null }
    case 'UserStatusPremiumGrantedEvent':
      return { ...status, premium: true, premiumUntil: event.payload.premiumUntil }
    case 'UserStatusPremiumRevokedEvent':
      return { ...status, premium: false, premiumUntil: null }
    case 'UserStatusDeletedEvent':
      return null
  }
}

/** Suspendu à l'instant `now` : une suspension temporaire échue ne compte plus. */
export const isSuspendedAt = (status: UserStatusResponse, now: number) =>
  status.status === 'SUSPENDED' && (status.suspendedUntil == null || Date.parse(status.suspendedUntil) > now)

/** Premium à l'instant `now` : droit accordé, non échu, compte actif. */
export const isPremiumAt = (status: UserStatusResponse, now: number) =>
  status.premium && status.status === 'ACTIVE' && (status.premiumUntil == null || Date.parse(status.premiumUntil) > now)
