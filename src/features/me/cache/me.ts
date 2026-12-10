import { optimistic, type OptimisticChange } from '../../../core/catalog/use-joutio-command.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import { profileQuery } from '../../profile/query/catalog.js'
import type { ProfileSettingsResponse } from '../domain/account-resource.js'
import { accountQuery, profileSettingsQuery } from '../query/catalog.js'

/** Les champs du profil que le joueur modifie, tels qu'ils s'affichent (`null` : effacé). */
type ProfileFields = Partial<Omit<ProfileResponse, 'playerId' | 'version'>>

/** Changement optimiste du profil du joueur, superposé à la ressource `profile` le temps de la commande. */
export const profileChange = (userId: string, fields: ProfileFields): OptimisticChange =>
  optimistic(profileQuery, userId, (profile) => ({ ...profile, ...fields }))

/** Changement optimiste des réglages du joueur (`profile-settings`). */
export const settingsChange = (
  userId: string,
  fields: Partial<Omit<ProfileSettingsResponse, 'playerId' | 'version'>>,
): OptimisticChange => optimistic(profileSettingsQuery, userId, (settings) => ({ ...settings, ...fields }))

/** Changement optimiste du compte privé (`account`). */
export const accountChange = (userId: string, fields: { birthDate?: string; termsVersion?: string }) =>
  optimistic(accountQuery, userId, (account) => ({ ...account, ...fields }))

/** Une valeur facultative telle qu'elle s'affiche : vide, elle efface le champ. */
export const shownOrNull = (value: string | null | undefined): string | null =>
  value === undefined || value === null || value === '' ? null : value
