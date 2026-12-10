import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { DuelStatsView } from '../types.js'

/** L'Elo et le bilan des duels humains d'un joueur (`duel-progress`) ; Elo de départ à la version -1. */
export type DuelProgressResponse = QueryPayload<'duel-progress'>
export type DuelProgressEvent = QueryEventOf<'duel-progress'>

/** Réducteur de `duel-progress` : la même application que `DuelProgress.apply` côté serveur. */
export function onDuelProgressEvent(progress: DuelProgressResponse, event: DuelProgressEvent): DuelProgressResponse {
  const { outcome, rated, ratingBefore, ratingChange, score } = event.payload
  const rating = ratingBefore + ratingChange
  const won = outcome === 'WIN'
  const current = won ? progress.winStreak.current + 1 : 0
  return {
    ...progress,
    rating,
    peakRating: Math.max(progress.peakRating, rating),
    ratedGames: rated ? progress.ratedGames + 1 : progress.ratedGames,
    wins: won ? progress.wins + 1 : progress.wins,
    draws: outcome === 'DRAW' ? progress.draws + 1 : progress.draws,
    losses: outcome === 'LOSS' ? progress.losses + 1 : progress.losses,
    winStreak: { current, best: Math.max(progress.winStreak.best, current) },
    bestScore: Math.max(progress.bestScore, score),
  }
}

/** Les compteurs des badges et les badges acquis d'un joueur (`badge-progress`) ; vides à la version -1. */
export type BadgeProgressResponse = QueryPayload<'badge-progress'>
export type BadgeProgressEvent = QueryEventOf<'badge-progress'>

/**
 * Réducteur de `badge-progress` : le client ne lit que les badges acquis. Les faits comptés (duel, abonné, défi)
 * avancent les compteurs du serveur, que le client ne lit pas : ils laissent la valeur telle quelle.
 */
export function onBadgeProgressEvent(
  progress: BadgeProgressResponse,
  event: BadgeProgressEvent,
): BadgeProgressResponse {
  switch (event.type) {
    case 'BadgeEarnedEvent': {
      const { badge } = event.payload
      if (progress.badges.includes(badge)) return progress
      return { ...progress, badges: [...progress.badges, badge] }
    }
    case 'DuelCountedEvent':
    case 'FollowerCountedEvent':
    case 'ChallengeCountedEvent':
      return progress
  }
}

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
