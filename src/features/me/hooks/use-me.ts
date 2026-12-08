import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { badgeProgressQuery, duelProgressQuery, profileQuery } from '../../profile/query/catalog.js'
import { playerPopularityQuery } from '../../social/query/catalog.js'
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

/** Les récompenses débloquées du joueur (`rewards`) ; le catalogue entier par `rewardEntriesOf`. */
export function useRewards(userId: string | undefined) {
  return useJoutioQuery(rewardsQuery, userId)
}

/**
 * Le compte connecté, composé de ses ressources (compte et ses règles, profil, réglages, duels, badges, récompenses,
 * popularité), chacune tenue par ses événements : aucune relecture. `data` : `undefined` tant que l'une manque.
 */
export function useMe(userId: string | undefined) {
  const { clock, http } = useJoutio()
  const parts = [
    useJoutioQuery(accountQuery, userId),
    useQuery(meQueries.accountPolicy(http)),
    useJoutioQuery(profileQuery, userId),
    useJoutioQuery(profileSettingsQuery, userId),
    useJoutioQuery(duelProgressQuery, userId),
    useJoutioQuery(badgeProgressQuery, userId),
    useJoutioQuery(rewardsQuery, userId),
    useJoutioQuery(playerPopularityQuery, userId),
  ] as const
  const [account, policy, profile, settings, duels, badges, rewards, popularity] = parts
  const data = useMemo(
    () =>
      account.data &&
      policy.data &&
      profile.data &&
      settings.data &&
      duels.data &&
      badges.data &&
      rewards.data &&
      popularity.data !== undefined
        ? composeMe(
            {
              account: account.data,
              policy: policy.data,
              profile: profile.data,
              settings: settings.data,
              duels: duels.data,
              badges: badges.data,
              rewards: rewards.data,
              popularity: popularity.data,
            },
            clock(),
          )
        : undefined,
    [
      account.data,
      policy.data,
      profile.data,
      settings.data,
      duels.data,
      badges.data,
      rewards.data,
      popularity.data,
      clock,
    ],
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
