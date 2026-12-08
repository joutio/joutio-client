import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Le suivi d'un joueur par un autre (`player-follow`, clé `suiveur:suivi`), gardé après « ne plus suivre ». */
export type PlayerFollowResponse = QueryPayload<'player-follow'>
export type PlayerFollowEvent = QueryEventOf<'player-follow'>

/** Le blocage d'un joueur par un autre (`player-block`, clé `bloqueur:bloqué`), lu par l'un et l'autre. */
export type PlayerBlockResponse = QueryPayload<'player-block'>
export type PlayerBlockEvent = QueryEventOf<'player-block'>

/** Réducteur de `player-follow`, comme `PlayerFollow.of` (player). */
export const onPlayerFollowEvent = (follow: PlayerFollowResponse, event: PlayerFollowEvent): PlayerFollowResponse =>
  event.type === 'PlayerFollowedEvent'
    ? { ...follow, followed: true, changedAt: event.payload.followedAt }
    : { ...follow, followed: false, changedAt: event.payload.unfollowedAt }

/** Réducteur de `player-block`, comme `PlayerBlock.of` (player). */
export const onPlayerBlockEvent = (block: PlayerBlockResponse, event: PlayerBlockEvent): PlayerBlockResponse =>
  event.type === 'PlayerBlockedEvent'
    ? { ...block, blocked: true, changedAt: event.payload.blockedAt }
    : { ...block, blocked: false, changedAt: event.payload.unblockedAt }

/** Clé d'une paire de joueurs distincts (`a:b`) : suivi ou blocage de `a` vers `b`. */
export const pairKey = (from: string | null | undefined, to: string | null | undefined) =>
  from && to && from !== to ? `${from}:${to}` : undefined

/** Le lien du lecteur vers un joueur : il le suit, il l'a bloqué, il en est bloqué. */
export interface Relation {
  following: boolean
  blocked: boolean
  blockedBy: boolean
}

/** La relation composée du suivi du lecteur, de son blocage et de celui de la cible ; absents : aucun lien. */
export const relationOf = (
  follow: PlayerFollowResponse | null | undefined,
  block: PlayerBlockResponse | null | undefined,
  blockedBy: PlayerBlockResponse | null | undefined,
): Relation => ({
  following: follow?.followed ?? false,
  blocked: block?.blocked ?? false,
  blockedBy: blockedBy?.blocked ?? false,
})
