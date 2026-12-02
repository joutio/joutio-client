import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { profileQuery, progressionQuery } from '../../profile/query/catalog.js'
import { followCountsQuery } from '../../social/query/catalog.js'
import { composeMe } from '../domain/me.js'
import { accountQuery, profileSettingsQuery, rewardsQuery } from '../query/catalog.js'
import { meQueries } from '../query/queries.js'

/** Le compte privé du joueur (`account`). */
export function useAccount(userId: string | undefined) {
  return useJoutioQuery(accountQuery, userId)
}

/** Les réglages privés du joueur (`profile-settings`). */
export function useProfileSettings(userId: string | undefined) {
  return useJoutioQuery(profileSettingsQuery, userId)
}

/** Les récompenses du joueur (`rewards`) : tout le catalogue, débloquées d'abord. */
export function useRewards(userId: string | undefined) {
  return useJoutioQuery(rewardsQuery, userId)
}

/**
 * Le compte connecté, composé de ses ressources (compte, profil, réglages, progression, récompenses, compteurs), chacune
 * tenue par ses événements : aucune relecture. `data` : `undefined` tant que l'une manque.
 */
export function useMe(userId: string | undefined) {
  const { clock } = useJoutio()
  const parts = [
    useJoutioQuery(accountQuery, userId),
    useJoutioQuery(profileQuery, userId),
    useJoutioQuery(profileSettingsQuery, userId),
    useJoutioQuery(progressionQuery, userId),
    useJoutioQuery(rewardsQuery, userId),
    useJoutioQuery(followCountsQuery, userId),
  ] as const
  const [account, profile, settings, progression, rewards, counts] = parts
  const data = useMemo(
    () =>
      account.data && profile.data && settings.data && progression.data && rewards.data && counts.data
        ? composeMe(
            {
              account: account.data,
              profile: profile.data,
              settings: settings.data,
              progression: progression.data,
              rewards: rewards.data,
              counts: counts.data,
            },
            clock(),
          )
        : undefined,
    [account.data, profile.data, settings.data, progression.data, rewards.data, counts.data, clock],
  )
  return {
    data,
    isPending: parts.some((part) => part.isPending),
    isError: parts.some((part) => part.isError),
    isFetching: parts.some((part) => part.isFetching),
    isRefetching: parts.some((part) => part.isRefetching),
    refetch: () => Promise.all(parts.map((part) => part.refetch())),
  }
}

/** Droit Premium effectif du joueur, seul. */
export function useIsPremium(userId: string | undefined) {
  return { data: useMe(userId).data?.premium }
}

/** Langue du compte, seule. */
export function useMyLanguage(userId: string | undefined) {
  return { data: useProfileSettings(userId).data?.language }
}

/** Joueurs bloqués par le joueur courant. */
export function useBlockedPlayers() {
  const { http } = useJoutio()
  return useQuery(meQueries.blocked(http))
}

/** Disponibilité d'un pseudonyme ; la saisie vide ne déclenche rien. */
export function usePseudonymAvailability(value: string) {
  const { http } = useJoutio()
  return useQuery(meQueries.pseudonymAvailability(http, value))
}
