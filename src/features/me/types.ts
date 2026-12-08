import type { QueryPayload } from '../../core/catalog/catalog.js'
import type { Language } from '../../core/types/common.js'
import type { BadgeView, DuelStatsView, ProgressionView } from '../profile/types.js'
import type { PlanLimitsView, PremiumSource } from '../premium/types.js'

/**
 * Le compte connecté, composé par le client (`useMe`) depuis ses ressources : `account` (identity) et ses règles
 * (`GET /api/me/account-policy`), `profile`, `profile-settings` et `player-popularity` (player), `duel-progress`,
 * `badge-progress` et `rewards` (progression). Plus aucune lecture composée côté BFF.
 */
export interface MeView {
  userId: string
  email: string
  pseudonym: string
  bio: string | null
  /** Code ISO-3166 alpha-2, `null` si non renseigné (portée Pays des classements). */
  country: string | null
  /** Options DiceBear sérialisées (JSON), `null` : avatar de base. */
  avatarOptions: string | null
  bannerUrl: string | null
  /** Clé du titre porté (`topicId:TIER`), null si aucun. */
  equippedTitle: string | null
  followingCount: number
  followersCount: number
  /** Codes des récompenses débloquées. */
  rewards: string[]
  language: Language
  /** Codes d'univers ordonnés (premier = principal), 3 au plus. */
  interests: string[]
  /** Onboarding terminé ou passé, ou au moins une partie jouée. */
  onboardingCompleted: boolean
  /** Droit Premium effectif à l'instant de la lecture (accordé, non échu, compte actif). */
  premium: boolean
  /** Échéance du droit accordé ; `null` = sans échéance ou aucun droit. */
  premiumUntil: string | null
  /** Origine du droit accordé ; `null` = aucun droit. */
  premiumSource: PremiumSource | null
  /** Limites du plan (`defaultPlanLimits`, miroir des politiques du BFF). */
  limits: PlanLimitsView
  progression: ProgressionView & { badges: BadgeView[] }
  stats: DuelStatsView
  /** Recherche expirée sans adversaire : entraînement automatique contre le bot (préférence du profil). */
  autoTrainOnTimeout: boolean
  /** Date de naissance privée (`AAAA-MM-JJ`), `null` si non renseignée. */
  birthDate: string | null
  /** Vrai si la date de naissance doit être demandée avant de jouer (compte récent sans date). */
  birthDateRequired: boolean
  /** Version des CGU en vigueur, à renvoyer à l'acceptation ; `null` = aucune exigée. */
  termsVersion: string | null
  /** Faux : l'app présente les CGU avant de jouer (`PUT /api/me/terms`). */
  termsUpToDate: boolean
}

/**
 * Règles du compte en vigueur (`GET /api/me/account-policy`, identity), communes à tous les joueurs : le client juge le
 * compte avec elles.
 */
export interface AccountPolicy {
  /** Les comptes créés depuis cet instant renseignent leur date de naissance avant de jouer ; `null` : jamais exigée. */
  birthDateRequiredSince: string | null
  /** Version des CGU en vigueur ; `null` : aucune acceptation exigée. */
  termsVersion: string | null
}

/** `PUT /api/me/birth-date`. */
export interface BirthDateRequest {
  birthDate: string
}

export type {
  AccountResponse,
  ProfileSettingsResponse,
  RewardCode,
  RewardEntry,
  RewardsResponse,
} from './domain/account-resource.js'

/** Un blocage en cours (`GET /api/me/blocked`), le record servi par `player-block`. */
export type PlayerBlock = NonNullable<QueryPayload<'player-block'>>
