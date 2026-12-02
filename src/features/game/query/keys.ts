import { typed } from '../../../core/query/keys.js'
import type { GameResultResponse } from '../types.js'

export const gameKeys = {
  root: ['games'] as const,
  /** Résultat figé d'une partie, vu par le lecteur (`/api/games/{id}/result`). */
  result: (gameId: string | undefined) => typed<GameResultResponse>()(['games', 'detail', gameId, 'result']),
  /** Horloge du serveur (`/api/clock`). */
  serverTime: () => typed<{ epochMillis: number }>()(['clock']),
  mutations: {
    answer: (gameId: string) => ['games', 'answer', gameId] as const,
  },
}
