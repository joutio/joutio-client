import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { getRecommendedTopics } from '../../home/services/home-query.service.js'
import type { TopicCardView } from '../../topics/types.js'

/** Premier thème de l'onboarding : 3 sujets par univers choisi, groupés dans l'ordre des intérêts (le premier est proposé). */
export const ONBOARDING_TOPICS_PER_CATEGORY = 3

/** Recommandations pour les intérêts en cours de saisie, avant leur enregistrement. */
export async function getRecommendations(
  http: HttpClient,
  interests: readonly string[],
  signal?: AbortSignalLike,
): Promise<TopicCardView[]> {
  return getRecommendedTopics(http, interests, [], ONBOARDING_TOPICS_PER_CATEGORY, signal)
}
