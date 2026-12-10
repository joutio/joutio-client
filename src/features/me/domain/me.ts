import { titleKeyOf } from '../../profile/domain/profile-resource.js'
import { defaultPlanLimits } from '../../premium/domain/plan.js'
import { badgeViewOf } from '../../profile/domain/badges.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import {
  duelsOf,
  duelStatsOf,
  type BadgeProgressResponse,
  type DuelProgressResponse,
} from '../../profile/domain/progression-resource.js'
import { countsOf, type PlayerPopularityResponse } from '../../social/domain/player-popularity-resource.js'
import type { AccountPolicy, MeView } from '../types.js'
import {
  birthDateRequired,
  isPremiumActive,
  requiredTermsVersion,
  termsUpToDate,
  type AccountResponse,
  type ProfileSettingsResponse,
  type RewardsResponse,
} from './account-resource.js'

/** Les ressources dont le compte connecté est composé. */
export interface MeParts {
  account: AccountResponse
  /** Les règles du compte en vigueur. */
  policy: AccountPolicy
  profile: ProfileResponse
  settings: ProfileSettingsResponse
  duels: DuelProgressResponse
  badges: BadgeProgressResponse
  rewards: RewardsResponse
  /** Abonnés et abonnements ; `null` : personne n'est relié au joueur. */
  popularity: PlayerPopularityResponse | null
}

/** Le compte connecté à l'instant `now`, composé de ses ressources. */
export function composeMe(parts: MeParts, now: number): MeView {
  const { account, policy, profile, settings, duels, badges, rewards, popularity } = parts
  const counts = countsOf(popularity)
  const premium = isPremiumActive(account, now)
  return {
    userId: profile.playerId,
    email: account.email,
    pseudonym: profile.pseudonym,
    bio: profile.bio,
    country: profile.country,
    avatarOptions: profile.avatarOptions,
    bannerUrl: profile.bannerUrl,
    equippedTitle: titleKeyOf(profile.equippedTitle),
    followingCount: counts.following,
    followersCount: counts.followers,
    rewards: rewards.rewards.map((reward) => reward.code),
    language: settings.language,
    interests: settings.interests,
    onboardingCompleted: settings.onboardingCompletedAt != null || duelsOf(duels) > 0,
    premium,
    premiumUntil: account.premium?.premiumUntil ?? null,
    premiumSource: account.premium?.source ?? null,
    limits: defaultPlanLimits(premium),
    progression: {
      rating: duels.rating,
      peakRating: duels.peakRating,
      ratedGames: duels.ratedGames,
      badges: badges.badges.map(badgeViewOf),
    },
    stats: duelStatsOf(duels),
    autoTrainOnTimeout: settings.autoTrainOnTimeout,
    birthDate: account.birthDate,
    birthDateRequired: birthDateRequired(account, policy),
    termsVersion: requiredTermsVersion(policy),
    termsUpToDate: termsUpToDate(account, policy),
  }
}
