import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { DuelStatsView } from '../types.js'

/** L'Elo et le bilan des duels humains d'un joueur (`duel-progress`) ; Elo de départ à la version -1. */
export type DuelProgressResponse = QueryPayload<'duel-progress'>
export type DuelProgressEvent = QueryEventOf<'duel-progress'>

/** Réducteur de `duel-progress` : chaque événement porte la progression entière. */
export const onDuelProgressEvent = (_progress: DuelProgressResponse, event: DuelProgressEvent): DuelProgressResponse =>
  event.payload.progress

/** Les compteurs des badges et les badges acquis d'un joueur (`badge-progress`) ; vides à la version -1. */
export type BadgeProgressResponse = QueryPayload<'badge-progress'>
export type BadgeProgressEvent = QueryEventOf<'badge-progress'>

/** Réducteur de `badge-progress` : chaque événement porte la progression entière. */
export const onBadgeProgressEvent = (
  _progress: BadgeProgressResponse,
  event: BadgeProgressEvent,
): BadgeProgressResponse => event.payload.progress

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
    currentWinStreak: progress.currentWinStreak,
    bestWinStreak: progress.bestWinStreak,
  }
}
