import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Le compte privé du joueur (`account`, identity) : e-mail, statut, Premium, date de naissance, CGU. */
export type AccountResponse = QueryPayload<'account'>
/** Les réglages privés (`profile-settings`, profile) : langue, centres d'intérêt, entraînement auto, onboarding. */
export type ProfileSettingsResponse = QueryPayload<'profile-settings'>
/** Les récompenses du joueur (`rewards`, profile) : tout le catalogue, débloquées d'abord. */
export type RewardsResponse = QueryPayload<'rewards'>

/** Droit Premium effectif à l'instant `now` : accordé, non échu, et compte non suspendu. */
export function isPremiumActive(
  account: Pick<AccountResponse, 'premiumSource' | 'premiumUntil' | 'status'>,
  now: number,
) {
  if (account.premiumSource == null || account.status !== 'ACTIVE') return false
  return account.premiumUntil == null || Date.parse(account.premiumUntil) > now
}
