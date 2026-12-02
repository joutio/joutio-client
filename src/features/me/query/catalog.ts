import { catalogCommand, catalogResource, type JoutioCommand } from '../../../core/catalog/catalog.js'
import type { components } from '../../../core/catalog/contract.js'

/** Les ressources privées du joueur au catalogue du BFF (ADR 0002). */
export const accountQuery = catalogResource('account')
export const profileSettingsQuery = catalogResource('profile-settings')
export const rewardsQuery = catalogResource('rewards')

type Schemas = components['schemas']

/** Correctif du profil : un champ absent reste inchangé, une chaîne vide efface un champ facultatif. */
export type ProfilePatch = Partial<Schemas['PlayerProfilePatch']>
/** Correctif des réglages : un champ absent reste inchangé. */
export type SettingsPatch = Partial<Schemas['ProfileCatalogEditSettingsRequest']>

export const editProfileCommand: JoutioCommand<ProfilePatch> = catalogCommand('edit-profile')
export const editSettingsCommand: JoutioCommand<SettingsPatch> = catalogCommand('edit-settings')
export const completeOnboardingCommand = catalogCommand('complete-onboarding')
export const setBirthDateCommand = catalogCommand('set-birth-date')
export const acceptTermsCommand = catalogCommand('accept-terms')
export const deleteAccountCommand = catalogCommand('delete-account')
