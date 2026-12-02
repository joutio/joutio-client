import { useQueryClient } from '@tanstack/react-query'
import { useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { useCommand } from '../../../core/query/use-command.js'
import { profileKeys } from '../../profile/query/keys.js'
import { accountChange, profileChange, settingsChange } from '../cache/me.js'
import {
  acceptTermsCommand,
  deleteAccountCommand,
  editProfileCommand,
  editSettingsCommand,
  setBirthDateCommand,
} from '../query/catalog.js'
import { meKeys } from '../query/keys.js'
import { requestDeletionCode } from '../services/me-command.service.js'

/** Date de naissance privée (`AAAA-MM-JJ`) : la demande de date disparaît tout de suite. */
export function useSetBirthDate(userId: string) {
  return useJoutioCommand(setBirthDateCommand, {
    optimistic: ({ birthDate }) => [accountChange(userId, { birthDate, birthDateRequired: false })],
  })
}

/** Acceptation des CGU en vigueur (`version` du compte) : la demande disparaît tout de suite. */
export function useAcceptTerms(userId: string) {
  return useJoutioCommand(acceptTermsCommand, {
    optimistic: () => [accountChange(userId, { termsUpToDate: true })],
  })
}

/**
 * Édition du profil (`edit-profile`) : pseudonyme, bio, pays, avatar, bannière, titre porté, en un correctif tout ou
 * rien. La ressource `profile` change tout de suite ; le titre porté passe aussi dans la liste des titres affichée.
 */
export function useEditProfile(userId: string) {
  const client = useQueryClient()
  return useJoutioCommand(editProfileCommand, {
    optimistic: (patch) => [profileChange(userId, patch)],
    accepted: ({ equippedTitle }) => {
      if (equippedTitle === undefined || equippedTitle === null) return
      client.setQueryData(profileKeys.titles(userId), (titles) =>
        titles ? { ...titles, equippedKey: equippedTitle === '' ? null : equippedTitle } : titles,
      )
    },
  })
}

/** Réglages (`edit-settings`) : langue, centres d'intérêt, entraînement automatique ; visibles tout de suite. */
export function useEditSettings(userId: string) {
  return useJoutioCommand(editSettingsCommand, {
    optimistic: (patch) => [settingsChange(userId, patch)],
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
