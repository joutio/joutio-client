import type { QueryPayload } from '../../../core/catalog/catalog.js'
import type { DuelStatsView } from '../types.js'

/** L'Elo et le bilan des duels humains d'un joueur (`duel-progress`) ; Elo de départ à la version -1. */
export type DuelProgressResponse = QueryPayload<'duel-progress'>

/** Les compteurs des badges et les badges acquis d'un joueur (`badge-progress`) ; vides à la version -1. */
export type BadgeProgressResponse = QueryPayload<'badge-progress'>

/** Nombre de duels humains joués. */
export const duelsOf = (progress: DuelProgressResponse) => progress.wins + progress.draws + progress.losses

/** Bilan des duels tiré de la progression : taux de victoire arrondi. */
export const duelStatsOf = (progress: DuelProgressResponse): DuelStatsView => {
  const played = duelsOf(progress)
  return {
    played,
    wins: progress.wins,
    losses: progress.losses,
    draws: progress.draws,
    winPercent: played === 0 ? 0 : Math.round((progress.wins * 100) / played),
    bestScore: progress.bestScore,
    currentWinStreak: progress.winStreak.current,
    bestWinStreak: progress.winStreak.best,
  }
}
