import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { onAccountEvent, onProfileSettingsEvent, onRewardsEvent } from '../domain/account-resource.js'

/** Les ressources privées du joueur au catalogue du BFF (ADR 0002). */
export const accountQuery = catalogQuery('account', onAccountEvent)
export const profileSettingsQuery = catalogQuery('profile-settings', onProfileSettingsEvent)
export const rewardsQuery = catalogQuery('rewards', onRewardsEvent)

/** Une commande par champ du profil (`update-*`, player). */
export const updatePseudonymCommand = catalogCommand('update-pseudonym')
export const updateAvatarCommand = catalogCommand('update-avatar')
export const updateBioCommand = catalogCommand('update-bio')
export const updateCountryCommand = catalogCommand('update-country')
export const updateBannerCommand = catalogCommand('update-banner')
export const updateEquippedTitleCommand = catalogCommand('update-equipped-title')

/** Une commande par réglage. */
export const updateLanguageCommand = catalogCommand('update-language')
export const updateInterestsCommand = catalogCommand('update-interests')
export const updateAutoTrainCommand = catalogCommand('update-auto-train')

export const completeOnboardingCommand = catalogCommand('complete-onboarding')
export const setBirthDateCommand = catalogCommand('set-birth-date')
export const acceptTermsCommand = catalogCommand('accept-terms')
export const deleteAccountCommand = catalogCommand('delete-account')
