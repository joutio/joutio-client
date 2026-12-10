import type { AbortSignalLike, HttpClient } from '../../../core/http.js'

/** Horloge serveur, hors catalogue. */
export async function getServerTime(http: HttpClient, signal?: AbortSignalLike): Promise<{ epochMillis: number }> {
  return http.get<{ epochMillis: number }>('/api/clock', { signal })
}
