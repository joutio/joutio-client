import type { AbortSignalLike, HttpClient } from '../../../core/http.js'
import { segment } from '../../../core/http.js'
import type { EventEnvelope } from '../../../core/index.js'
import type { GameEvent } from '../domain/game-event.js'
import type { GameResultResponse } from '../types.js'

/** Endpoints des parties et de l'horloge serveur. */
export async function getServerTime(http: HttpClient, signal?: AbortSignalLike): Promise<{ epochMillis: number }> {
  return http.get<{ epochMillis: number }>('/api/clock', { signal })
}

export async function getGameResult(
  http: HttpClient,
  gameId: string,
  signal?: AbortSignalLike,
): Promise<GameResultResponse> {
  return http.get<GameResultResponse>(`/api/games/${segment(gameId)}/result`, { signal })
}

export async function getGameEvents(
  http: HttpClient,
  gameId: string,
  signal?: AbortSignalLike,
): Promise<EventEnvelope<GameEvent>[]> {
  return http.get<EventEnvelope<GameEvent>[]>(`/api/games/${segment(gameId)}/events`, { signal })
}
