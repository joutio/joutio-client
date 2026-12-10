import { titleKeyOf } from './profile-resource.js'
import { countsOf, type PlayerPopularityResponse } from '../../social/domain/player-popularity-resource.js'
import type { Relation } from '../../social/domain/relation-resource.js'
import type { PlayerProfileView } from '../types.js'
import type { ProfileResponse } from './profile-resource.js'
import { duelStatsOf, type DuelProgressResponse } from './progression-resource.js'
import {
  isPremiumAt,
  isSuspendedAt,
  SYSTEM_USER_ID,
  type UserStatusResponse,
  type PresenceResponse,
} from './player-resources.js'

/** Les ressources dont la fiche d'un joueur est composée. */
export interface PlayerParts {
  profile: ProfileResponse
  progression: DuelProgressResponse
  /** Abonnés et abonnements ; `null` : personne n'est relié au joueur. */
  popularity: PlayerPopularityResponse | null
  /** Statut public ; `null` sans statut (compte supprimé ou antérieur au statut). */
  status: UserStatusResponse | null
  presence: PresenceResponse | null | undefined
  /** Relation du lecteur vers le joueur ; absente sur sa propre fiche. */
  relation: Relation | null | undefined
}

/**
 * La fiche d'un joueur vue par `viewerId` à l'instant `now`. Le bot (compte système) n'expose que son identité :
 * ni progression, ni statistiques, ni social.
 */
export function composePlayer(parts: PlayerParts, viewerId: string | undefined, now: number): PlayerProfileView {
  const { profile, progression, popularity, status, presence, relation } = parts
  const counts = countsOf(popularity)
  const bot = profile.playerId === SYSTEM_USER_ID
  return {
    userId: profile.playerId,
    pseudonym: profile.pseudonym,
    bio: bot ? null : profile.bio,
    country: bot ? null : profile.country,
    avatarOptions: profile.avatarOptions,
    bannerUrl: bot ? null : profile.bannerUrl,
    equippedTitle: bot ? null : titleKeyOf(profile.equippedTitle),
    isMe: profile.playerId === viewerId,
    following: relation?.following ?? false,
    presence:
      bot || !presence ? null : { userId: presence.playerId, status: presence.status, lastSeenAt: presence.lastSeenAt },
    progression: bot
      ? { rating: progression.rating, peakRating: progression.peakRating, ratedGames: 0 }
      : { rating: progression.rating, peakRating: progression.peakRating, ratedGames: progression.ratedGames },
    stats: bot
      ? duelStatsOf({
          ...progression,
          wins: 0,
          losses: 0,
          draws: 0,
          bestScore: 0,
          winStreak: { current: 0, best: 0 },
        })
      : duelStatsOf(progression),
    followersCount: bot ? 0 : counts.followers,
    followingCount: bot ? 0 : counts.following,
    suspended: !bot && status !== null && isSuspendedAt(status, now),
    premium: !bot && status !== null && isPremiumAt(status, now),
    blocked: relation?.blocked ?? false,
    bot,
  }
}
