import { useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { useCommand } from '../../../core/query/use-command.js'
import { accountChange, profileChange, settingsChange, shownOrNull } from '../cache/me.js'
import { equippedTitleOf } from '../../profile/domain/profile-resource.js'
import {
  acceptTermsCommand,
  deleteAccountCommand,
  setBirthDateCommand,
  updateAutoTrainCommand,
  updateAvatarCommand,
  updateBannerCommand,
  updateBioCommand,
  updateCountryCommand,
  updateEquippedTitleCommand,
  updateInterestsCommand,
  updateLanguageCommand,
  updatePseudonymCommand,
} from '../query/catalog.js'
import { meKeys } from '../query/keys.js'
import { requestDeletionCode } from '../services/me-command.service.js'

/** Date de naissance privée (`AAAA-MM-JJ`) : la demande de date disparaît tout de suite. */
export function useSetBirthDate(userId: string) {
  return useJoutioCommand(setBirthDateCommand, {
    optimistic: ({ birthDate }) => [accountChange(userId, { birthDate })],
  })
}

/** Acceptation des CGU en vigueur (`version` du compte) : la demande disparaît tout de suite. */
export function useAcceptTerms(userId: string) {
  return useJoutioCommand(acceptTermsCommand, {
    optimistic: ({ version }) => [accountChange(userId, { termsVersion: version })],
  })
}

/** Pseudonyme (`update-pseudonym`) : la ressource `profile` change tout de suite. */
export function useUpdatePseudonym(userId: string) {
  return useJoutioCommand(updatePseudonymCommand, {
    optimistic: ({ pseudonym }) => [profileChange(userId, { pseudonym })],
  })
}

/** Avatar (`update-avatar`, options de l'éditeur sérialisées). */
export function useUpdateAvatar(userId: string) {
  return useJoutioCommand(updateAvatarCommand, {
    optimistic: ({ avatarOptions }) => [profileChange(userId, { avatarOptions: shownOrNull(avatarOptions) })],
  })
}

/** Bio (`update-bio`) ; vide, elle est retirée. */
export function useUpdateBio(userId: string) {
  return useJoutioCommand(updateBioCommand, {
    optimistic: ({ bio }) => [profileChange(userId, { bio: shownOrNull(bio) })],
  })
}

/** Pays (`update-country`, ISO 3166-1 alpha-2) ; vide, il est retiré. */
export function useUpdateCountry(userId: string) {
  return useJoutioCommand(updateCountryCommand, {
    optimistic: ({ country }) => [profileChange(userId, { country: shownOrNull(country) })],
  })
}

/** Bannière (`update-banner`, URL envoyée d'abord par `POST /api/media`) ; vide, elle est retirée. */
export function useUpdateBanner(userId: string) {
  return useJoutioCommand(updateBannerCommand, {
    optimistic: ({ bannerUrl }) => [profileChange(userId, { bannerUrl: shownOrNull(bannerUrl) })],
  })
}

/**
 * Titre porté (`update-equipped-title`, clé `topicId:TIER` d'un titre débloqué) ; vide, il est retiré. Le titre porté
 * des listes de titres (`useTitles`) change avec la ressource `profile`.
 */
export function useUpdateEquippedTitle(userId: string) {
  return useJoutioCommand(updateEquippedTitleCommand, {
    optimistic: ({ titleKey }) => [profileChange(userId, { equippedTitle: equippedTitleOf(shownOrNull(titleKey)) })],
  })
}

/** Langue de l'interface (`update-language`). */
export function useUpdateLanguage(userId: string) {
  return useJoutioCommand(updateLanguageCommand, {
    optimistic: ({ language }) => [settingsChange(userId, { language })],
  })
}

/** Centres d'intérêt (`update-interests`, univers). */
export function useUpdateInterests(userId: string) {
  return useJoutioCommand(updateInterestsCommand, {
    optimistic: ({ interests }) => [settingsChange(userId, { interests })],
  })
}

/** Entraînement automatique quand l'adversaire ne vient pas (`update-auto-train`). */
export function useUpdateAutoTrain(userId: string) {
  return useJoutioCommand(updateAutoTrainCommand, {
    optimistic: ({ autoTrainOnTimeout }) => [settingsChange(userId, { autoTrainOnTimeout })],
  })
}

/** Demande le code de suppression du compte (envoyé par e-mail). */
export function useRequestDeletionCode() {
  return useCommand(meKeys.mutations.deletionCode(), (_: void, { http }) => requestDeletionCode(http))
}

/** Supprime le compte avec le code reçu : répond une fois le compte effacé ; l'app termine la session au succès. */
export function useDeleteAccount() {
  return useJoutioCommand(deleteAccountCommand)
}
