import { optimistic, type OptimisticChange } from '../../../core/catalog/use-joutio-command.js'
import { profileQuery } from '../../profile/query/catalog.js'
import { accountQuery, profileSettingsQuery, type ProfilePatch, type SettingsPatch } from '../query/catalog.js'

const defined = <T extends object>(fields: T) =>
  Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined && value !== null)) as Partial<T>

/** Le correctif tel qu'il s'affiche : une chaîne vide efface le champ (`null`). */
const shown = (patch: ProfilePatch) =>
  Object.fromEntries(Object.entries(defined(patch)).map(([key, value]) => [key, value === '' ? null : value]))

/** Changement optimiste du profil du joueur, superposé à la ressource `profile` le temps de la commande. */
export const profileChange = (userId: string, patch: ProfilePatch): OptimisticChange =>
  optimistic(profileQuery, userId, (profile) => ({ ...profile, ...shown(patch) }))

/** Changement optimiste des réglages du joueur (`profile-settings`). */
export const settingsChange = (userId: string, patch: SettingsPatch & { onboardingCompleted?: boolean }) =>
  optimistic(profileSettingsQuery, userId, (settings) => ({
    ...settings,
    ...(defined(patch) as Partial<typeof settings>),
  }))

/** Changement optimiste du compte privé (`account`). */
export const accountChange = (
  userId: string,
  fields: { birthDate?: string; birthDateRequired?: boolean; termsUpToDate?: boolean },
) => optimistic(accountQuery, userId, (account) => ({ ...account, ...fields }))
