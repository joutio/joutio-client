import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { PseudonymAvailability } from '../../profile/types.js'
import type { PlayerBlock } from '../types.js'

/** Blocages actifs du joueur connecté ; l'app affiche chaque joueur par sa référence (`usePlayerRef`). */
export async function getBlockedPlayers(http: HttpClient, signal?: AbortSignalLike): Promise<PlayerBlock[]> {
  return http.get<PlayerBlock[]>('/api/me/blocked', { signal })
}

export async function checkPseudonymAvailability(
  http: HttpClient,
  value: string,
  signal?: AbortSignalLike,
): Promise<PseudonymAvailability> {
  return http.get<PseudonymAvailability>('/api/profiles/pseudonym-availability', { query: { value }, signal })
}
