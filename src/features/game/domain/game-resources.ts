import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import type { PlayerStatusResponse } from '../../profile/domain/player-resources.js'
import { isPremiumAt, isSuspendedAt } from '../../profile/domain/player-resources.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import type { BadgeView } from '../../profile/types.js'
import { masteryOf } from '../../topics/domain/mastery.js'
import { topicRefOf, type TopicResponse } from '../../topics/domain/topic-resource.js'
import type { ActiveGameView, GameResultResponse, GameResultView } from '../types.js'

/** Les parties en cours d'un joueur (`active-games`, game) : ids, les plus récentes d'abord. */
export type ActiveGamesResponse = QueryPayload<'active-games'>
export type ActiveGamesEvent = QueryEventOf<'active-games'>
/** La récompense d'un duel vue par l'un de ses joueurs (`game-reward`, profile) : valeur entière. */
export type GameRewardResponse = QueryPayload<'game-reward'>

/** Clé `lecteur:partie` de la récompense d'un duel. */
export const gameRewardKey = (userId: string, gameId: string) => `${userId}:${gameId}`

/** Une partie entre dans les parties en cours (en tête) ou en sort. */
export function onActiveGamesEvent(list: ActiveGamesResponse, event: ActiveGamesEvent): ActiveGamesResponse {
  switch (event.type) {
    case 'Started': {
      const game = event.payload.game
      return list.games.some((entry) => entry.gameId === game.gameId) ? list : { ...list, games: [game, ...list.games] }
    }
    case 'Ended':
      return { ...list, games: list.games.filter((entry) => entry.gameId !== event.payload.gameId) }
  }
}

/** Une partie en cours composée pour la bannière « Rejoindre » ; pas d'adversaire pour un entraînement. */
export function composeActiveGame(
  game: ActiveGamesResponse['games'][number],
  topic: TopicResponse | null | undefined,
  opponent: ProfileResponse | null | undefined,
  status: PlayerStatusResponse | null | undefined,
  now: number,
): ActiveGameView {
  return {
    gameId: game.gameId,
    topic: topicRefOf(game.topicId, topic),
    opponent: game.opponentType === 'BOT' || !opponent ? null : playerRef(opponent, status, now),
    opponentType: game.opponentType,
    createdAt: game.createdAt,
  }
}

/** Ce que le résultat lit autour de la partie : récompense, sujet et adversaire, `undefined` tant que non lus. */
export interface GameResultParts {
  readonly reward: GameRewardResponse | null | undefined
  readonly topic: TopicResponse | null | undefined
  readonly opponent: ProfileResponse | null | undefined
  readonly opponentStatus: PlayerStatusResponse | null | undefined
}

/**
 * Le résultat d'un duel composé pour l'écran de fin : la partie (game, figée) et sa récompense (profile, poussée
 * jusqu'à être complète). Tant que la récompense manque, `reward` vaut `null` et l'Elo est celui du départ.
 */
export function composeGameResult(result: GameResultResponse, parts: GameResultParts, now: number): GameResultView {
  const { reward } = parts
  const eloDelta = reward?.eloDelta ?? 0
  const opponentEloDelta = reward?.opponentEloDelta ?? 0
  const rating = reward?.rating ?? Math.max(0, (result.rating ?? 0) + eloDelta)
  const topicXp = reward?.topicXp ?? 0
  const mastery = masteryOf(topicXp)
  return {
    myScore: result.myScore,
    opponentScore: result.opponentScore,
    winnerId: result.winnerId,
    botGame: result.botGame,
    basePoints: result.basePoints,
    speedBonus: result.speedBonus,
    correctAnswers: result.correctAnswers,
    fastAnswers: result.fastAnswers,
    answeredRounds: result.answeredRounds,
    totalRounds: result.totalRounds,
    reward: reward ? { xp: reward.xp, victoryBonus: reward.victoryBonus } : null,
    progression: {
      rating,
      peakRating: reward?.peakRating ?? rating,
      ratedGames: reward?.ratedGames ?? 0,
    },
    topicMastery: {
      xp: topicXp,
      xpGained: reward?.xp ?? 0,
      tier: mastery.tier,
      nextTier: mastery.nextTier,
      tierProgressPercent: mastery.progressPercent,
      tierRemainingXp: mastery.remainingXp,
    },
    eloDelta,
    rated: reward?.rated ?? false,
    opponentRating: reward?.opponentRating ?? Math.max(0, (result.opponentRating ?? 0) + opponentEloDelta),
    opponentEloDelta,
    opponentRated: reward?.opponentRated ?? false,
    topic: topicRefOf(result.topicId, parts.topic),
    opponent: result.botGame || !parts.opponent ? null : playerRef(parts.opponent, parts.opponentStatus, now),
    opponentId: result.opponentId,
    botDifficulty: result.botDifficulty,
    opponentDeleted: !result.botGame && (parts.opponent === null || parts.opponentStatus?.status === 'DELETED'),
    badges: (reward?.badges ?? []) as BadgeView[],
    rounds: result.rounds.map((round) => ({
      round: round.round,
      questionId: round.questionId,
      questionText: round.questionText,
      answers: round.answers,
      translations: round.translations,
      imageUrl: round.imageUrl,
      imageAlt: round.imageAlt,
      bonus: round.bonus,
      correctAnswer: round.correctAnswer,
      myAnswer: round.myAnswer,
      opponentAnswer: round.opponentAnswer,
    })),
  }
}

const playerRef = (profile: ProfileResponse, status: PlayerStatusResponse | null | undefined, now: number) => ({
  userId: profile.userId,
  pseudonym: profile.pseudonym,
  avatarOptions: profile.avatarOptions,
  suspended: status ? isSuspendedAt(status, now) : false,
  premium: status ? isPremiumAt(status, now) : false,
})
