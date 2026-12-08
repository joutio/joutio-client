import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import { BADGES, type BadgeCode } from '../../profile/domain/badges.js'
import type { AccountPolicy } from '../types.js'

/**
 * Le compte privé du joueur (`account`, identity), tel qu'identity le stocke : e-mail, statut et suspension, Premium,
 * date de naissance, CGU acceptées. Jugé au client avec les règles en vigueur (`AccountPolicy`).
 */
export type AccountResponse = QueryPayload<'account'>
export type AccountEvent = QueryEventOf<'account'>

/** Réducteur de `account` : chaque événement porte le compte entier. */
export const onAccountEvent = (_account: AccountResponse, event: AccountEvent): AccountResponse => event.payload.user

/**
 * Les réglages privés (`profile-settings`, player) : langue, centres d'intérêt, entraînement auto, fin de l'onboarding ;
 * valeurs par défaut à la version -1 avant tout réglage.
 */
export type ProfileSettingsResponse = QueryPayload<'profile-settings'>
export type ProfileSettingsEvent = QueryEventOf<'profile-settings'>

/** Réducteur de `profile-settings` : chaque événement porte les réglages entiers. */
export const onProfileSettingsEvent = (
  _settings: ProfileSettingsResponse,
  event: ProfileSettingsEvent,
): ProfileSettingsResponse => event.payload.settings

/** Les récompenses débloquées du joueur (`rewards`, progression), plus récentes d'abord ; vides à la version -1. */
export type RewardsResponse = QueryPayload<'rewards'>
export type RewardsEvent = QueryEventOf<'rewards'>
export type RewardCode = RewardsResponse['rewards'][number]['code']

/** Réducteur de `rewards` : l'état entier quand l'événement le porte, sinon la récompense accordée s'ajoute en tête. */
export const onRewardsEvent = (rewards: RewardsResponse, event: RewardsEvent): RewardsResponse => {
  if (event.payload.rewards) return event.payload.rewards
  const { rewardCode: code, source, unlockedAt } = event.payload
  if (rewards.rewards.some((reward) => reward.code === code)) return rewards
  return { ...rewards, rewards: [{ code, source, unlockedAt }, ...rewards.rewards] }
}

/** Catalogue des récompenses, miroir de `RewardRules` (progression) : le badge qui débloque chacune. */
export const REWARDS: Record<RewardCode, { badge: BadgeCode }> = {
  MICAH_AVATAR: { badge: 'ASSIDUITY_BRONZE' },
}

/** Une récompense du catalogue, débloquée ou non, avec le badge qui la débloque. */
export interface RewardEntry {
  code: RewardCode
  unlocked: boolean
  unlockedAt: string | null
  badgeCode: BadgeCode
  /** Libellé source (français) du badge. */
  badgeLabel: string
  /** Cible du badge (jours, duels…). */
  target: number
}

/** Tout le catalogue des récompenses, débloquées d'abord. */
export function rewardEntriesOf(rewards: RewardsResponse | null | undefined): RewardEntry[] {
  return (Object.keys(REWARDS) as RewardCode[])
    .map((code) => {
      const badgeCode = REWARDS[code].badge
      const grant = rewards?.rewards.find((reward) => reward.code === code)
      return {
        code,
        unlocked: grant !== undefined,
        unlockedAt: grant?.unlockedAt ?? null,
        badgeCode,
        badgeLabel: BADGES[badgeCode].label,
        target: BADGES[badgeCode].target,
      }
    })
    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked))
}

/** Droit Premium effectif à l'instant `now` : accordé, non échu, et compte actif. */
export function isPremiumActive(account: Pick<AccountResponse, 'premium' | 'status'>, now: number) {
  if (account.premium == null || account.status !== 'ACTIVE') return false
  return account.premium.premiumUntil == null || Date.parse(account.premium.premiumUntil) > now
}

/** Date de naissance à demander avant de jouer : absente, sur un compte créé depuis sa mise en service. */
export function birthDateRequired(account: Pick<AccountResponse, 'birthDate' | 'createdAt'>, policy: AccountPolicy) {
  return (
    account.birthDate == null &&
    policy.birthDateRequiredSince != null &&
    Date.parse(account.createdAt) >= Date.parse(policy.birthDateRequiredSince)
  )
}

/** Version des CGU à faire accepter, `null` si aucune. */
export const requiredTermsVersion = (policy: AccountPolicy) =>
  policy.termsVersion == null || policy.termsVersion.trim() === '' ? null : policy.termsVersion

/** Le joueur a accepté les CGU en vigueur, ou aucune n'est exigée. */
export function termsUpToDate(account: Pick<AccountResponse, 'termsVersion'>, policy: AccountPolicy) {
  const required = requiredTermsVersion(policy)
  return required === null || required === account.termsVersion
}
