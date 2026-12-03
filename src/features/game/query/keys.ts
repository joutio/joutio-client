import { typed } from '../../../core/query/keys.js'
import type { GameResponse } from '../domain/game-response.js'

export const gameKeys = {
  root: ['games'] as const,
  /** Parties en cours du joueur connecté (`/api/games/active`), lues à l'ouverture. */
  active: (userId: string | undefined) => typed<GameResponse[]>()(['games', 'active', userId]),
  /** Horloge du serveur (`/api/clock`). */
  serverTime: () => typed<{ epochMillis: number }>()(['clock']),
  mutations: {
    answer: (gameId: string) => ['games', 'answer', gameId] as const,
  },
}
