import { queryOptions, skipToken, useQuery } from '@tanstack/react-query'
import { useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import type { HttpClient } from '../../../core/http.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { settingsChange } from '../../me/cache/me.js'
import { completeOnboardingCommand } from '../../me/query/catalog.js'
import { getRecommendations } from '../services/onboarding-query.service.js'
import { onboardingKeys } from '../query/keys.js'

export const onboardingQueries = {
  recommendations: (http: HttpClient, interests: readonly string[]) =>
    queryOptions({
      queryKey: onboardingKeys.recommendations(interests),
      queryFn: interests.length > 0 ? ({ signal }) => getRecommendations(http, interests, signal) : skipToken,
    }),
}

/** Recommandations de sujets pour les centres d'intérêt choisis ; aucun choix : aucune requête. */
export function useRecommendations(interests: readonly string[]) {
  const { http } = useJoutio()
  return useQuery(onboardingQueries.recommendations(http, interests))
}

/**
 * Termine l'entrée dans l'app (`complete-onboarding`) : le compte passe « onboardé » tout de suite. Les centres
 * d'intérêt choisis s'enregistrent avant, par `useUpdateInterests`.
 */
export function useCompleteOnboarding(userId: string) {
  const { clock } = useJoutio()
  return useJoutioCommand(completeOnboardingCommand, {
    optimistic: () => [settingsChange(userId, { onboardingCompletedAt: new Date(clock()).toISOString() })],
  })
}
