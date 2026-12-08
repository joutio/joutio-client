import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { Suggestions } from '../types.js'

/** Recherche globale (`recherche.md` § 3) : ids des sujets et des joueurs d'une même requête. */
export async function getSuggestions(
  http: HttpClient,
  query: string,
  limit: number,
  signal?: AbortSignalLike,
): Promise<Suggestions> {
  return http.get<Suggestions>('/api/suggestions', { query: { q: query, limit }, signal })
}
