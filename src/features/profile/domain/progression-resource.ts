import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { DuelStatsView } from '../types.js'

/** La progression publique d'un joueur (`progression`) : Elo, badges, bilan des duels. */
export type ProgressionResponse = QueryPayload<'progression'>

/** Bilan des duels tiré de la progression : taux de victoire arrondi. */
export const duelStatsOf = (progression: ProgressionResponse): DuelStatsView => ({
  played: progression.gamesPlayed,
  wins: progression.wins,
  losses: progression.losses,
  draws: progression.draws,
  winPercent: progression.gamesPlayed === 0 ? 0 : Math.round((progression.wins * 100) / progression.gamesPlayed),
  bestScore: progression.bestScore,
  currentWinStreak: progression.currentWinStreak,
  bestWinStreak: progression.bestWinStreak,
})
