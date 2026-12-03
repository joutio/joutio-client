import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import type { GameResponse } from '../domain/game-response.js'

/** Endpoints des parties et de l'horloge serveur. */
export async function getServerTime(http: HttpClient, signal?: AbortSignalLike): Promise<{ epochMillis: number }> {
  return http.get<{ epochMillis: number }>('/api/clock', { signal })
}

export async function getActiveGames(http: HttpClient, signal?: AbortSignalLike): Promise<GameResponse[]> {
  return http.get<GameResponse[]>('/api/games/active', { signal })
}
