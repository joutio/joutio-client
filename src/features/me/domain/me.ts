import { defaultPlanLimits } from '../../premium/domain/plan.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import { duelStatsOf, type ProgressionResponse } from '../../profile/domain/progression-resource.js'
import type { BadgeView } from '../../profile/types.js'
import type { FollowCountsResponse } from '../../social/domain/follow-counts-resource.js'
import type { MeView } from '../types.js'
import {
  isPremiumActive,
  type AccountResponse,
  type ProfileSettingsResponse,
  type RewardsResponse,
} from './account-resource.js'

/** Les ressources dont le compte connecté est composé. */
export interface MeParts {
  account: AccountResponse
  profile: ProfileResponse
  settings: ProfileSettingsResponse
  progression: ProgressionResponse
  rewards: RewardsResponse
  counts: FollowCountsResponse
}

/** Le compte connecté à l'instant `now`, composé de ses ressources. */
export function composeMe(parts: MeParts, now: number): MeView {
  const { account, profile, settings, progression, rewards, counts } = parts
  const premium = isPremiumActive(account, now)
  return {
    userId: profile.userId,
    email: account.email,
    pseudonym: profile.pseudonym,
    bio: profile.bio,
    country: profile.country,
    avatarOptions: profile.avatarOptions,
    bannerUrl: profile.bannerUrl,
    equippedTitle: profile.equippedTitle,
    followingCount: counts.following,
    followersCount: counts.followers,
    rewards: rewards.rewards.filter((reward) => reward.unlocked).map((reward) => reward.code),
    language: settings.language,
    interests: settings.interests,
    onboardingCompleted: settings.onboardingCompleted || progression.gamesPlayed > 0,
    premium,
    premiumUntil: account.premiumUntil,
    premiumSource: account.premiumSource,
    limits: defaultPlanLimits(premium),
    progression: {
      rating: progression.rating,
      peakRating: progression.peakRating,
      ratedGames: progression.ratedGames,
      badges: progression.badges as BadgeView[],
    },
    stats: duelStatsOf(progression),
    autoTrainOnTimeout: settings.autoTrainOnTimeout,
    birthDate: account.birthDate,
    birthDateRequired: account.birthDateRequired,
    termsVersion: account.termsVersion,
    termsUpToDate: account.termsUpToDate,
  }
}
