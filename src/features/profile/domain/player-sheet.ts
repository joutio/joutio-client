import type { FollowCountsResponse } from '../../social/domain/follow-counts-resource.js'
import type { RelationResponse } from '../../social/domain/relation-resource.js'
import type { PlayerProfileView } from '../types.js'
import type { ProfileResponse } from './profile-resource.js'
import { duelStatsOf, type ProgressionResponse } from './progression-resource.js'
import {
  isPremiumAt,
  isSuspendedAt,
  SYSTEM_USER_ID,
  type PlayerStatusResponse,
  type PresenceResponse,
} from './player-resources.js'

/** Les ressources dont la fiche d'un joueur est composée. */
export interface PlayerParts {
  profile: ProfileResponse
  progression: ProgressionResponse
  counts: FollowCountsResponse
  status: PlayerStatusResponse
  presence: PresenceResponse | null | undefined
  /** Relation du lecteur vers le joueur ; absente sur sa propre fiche. */
  relation: RelationResponse | null | undefined
}

/**
 * La fiche d'un joueur vue par `viewerId` à l'instant `now`. Le bot (compte système) n'expose que son identité :
 * ni progression, ni statistiques, ni social.
 */
export function composePlayer(parts: PlayerParts, viewerId: string | undefined, now: number): PlayerProfileView {
  const { profile, progression, counts, status, presence, relation } = parts
  const bot = profile.userId === SYSTEM_USER_ID
  return {
    userId: profile.userId,
    pseudonym: profile.pseudonym,
    bio: bot ? null : profile.bio,
    country: bot ? null : profile.country,
    avatarOptions: profile.avatarOptions,
    bannerUrl: bot ? null : profile.bannerUrl,
    equippedTitle: bot ? null : profile.equippedTitle,
    isMe: profile.userId === viewerId,
    following: relation?.following ?? false,
    presence:
      bot || !presence ? null : { userId: presence.userId, status: presence.status, lastSeenAt: presence.lastSeenAt },
    progression: bot
      ? { rating: progression.rating, peakRating: progression.peakRating, ratedGames: 0 }
      : { rating: progression.rating, peakRating: progression.peakRating, ratedGames: progression.ratedGames },
    stats: bot
      ? duelStatsOf({
          ...progression,
          gamesPlayed: 0,
          wins: 0,
          losses: 0,
          draws: 0,
          bestScore: 0,
          currentWinStreak: 0,
          bestWinStreak: 0,
        })
      : duelStatsOf(progression),
    followersCount: bot ? 0 : counts.followers,
    followingCount: bot ? 0 : counts.following,
    suspended: !bot && isSuspendedAt(status, now),
    premium: !bot && isPremiumAt(status, now),
    blocked: relation?.blocked ?? false,
    bot,
  }
}
