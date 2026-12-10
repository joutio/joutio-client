import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'
import { badgeViewOf } from '../../profile/domain/badges.js'
import type { UserStatusResponse } from '../../profile/domain/player-resources.js'
import { isPremiumAt, isSuspendedAt } from '../../profile/domain/player-resources.js'
import type { DuelProgressResponse } from '../../profile/domain/progression-resource.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import { masteryOf } from '../../topics/domain/mastery.js'
import { topicRefOf, type TopicProgressResponse, type TopicResponse } from '../../topics/domain/topic-resource.js'
import type { ActiveGameView, GameResult, GameResultView } from '../types.js'
import { isBotGame, opponentOf, type GameResponse } from './game-response.js'

/**
 * Ce qu'une partie a rapporté à l'un de ses joueurs (`game-reward`, progression) : XP, Elo après la partie, badges ;
 * `null` tant que rien n'est compté.
 */
export type GameRewardResponse = QueryPayload<'game-reward'>
export type GameRewardEvent = QueryEventOf<'game-reward'>

/** Réducteur de `game-reward` : chaque événement porte la récompense entière. */
export const onGameRewardEvent = (_reward: GameRewardResponse, event: GameRewardEvent): GameRewardResponse =>
  event.payload.reward

/** Clé `joueur:partie` de la récompense d'un duel. */
export const gameRewardKey = (userId: string, gameId: string) => `${userId}:${gameId}`

/** Une partie en cours composée pour la bannière « Rejoindre » ; pas d'adversaire pour un entraînement. */
export function composeActiveGame(
  game: GameResponse,
  topic: TopicResponse | null | undefined,
  opponent: ProfileResponse | null | undefined,
  status: UserStatusResponse | null | undefined,
  now: number,
): ActiveGameView {
  return {
    gameId: game.gameId,
    topic: topicRefOf(game.topicId, topic),
    opponent: isBotGame(game) || !opponent ? null : playerRef(opponent, status, now),
    opponentType: isBotGame(game) ? 'BOT' : 'HUMAN',
    createdAt: game.createdAt,
  }
}

/** L'adversaire humain de `playerId` dans la partie ; `null` contre le bot. */
export function humanOpponentOf(game: GameResponse, playerId: string): string | null {
  if (isBotGame(game)) return null
  return opponentOf(game, playerId)?.playerId ?? null
}

/** Ce que le résultat lit autour de la partie : récompense, sujet et adversaire, `undefined` tant que non lus. */
export interface GameResultParts {
  readonly reward: GameRewardResponse | null | undefined
  /** La récompense de l'adversaire humain dans la même partie (son Elo après le duel). */
  readonly opponentReward: GameRewardResponse | null | undefined
  /** L'Elo du joueur (`duel-progress`) : pic et duels classés. */
  readonly duel: DuelProgressResponse | null | undefined
  /** L'XP du joueur dans le sujet de la partie (`topic-progress`). */
  readonly topicProgress: TopicProgressResponse | null | undefined
  readonly topic: TopicResponse | null | undefined
  readonly opponent: ProfileResponse | null | undefined
  readonly opponentStatus: UserStatusResponse | null | undefined
}

/**
 * Le résultat d'un duel composé pour l'écran de fin : la partie (game, figée) et les récompenses des deux joueurs
 * (progression, poussées jusqu'à être complètes). Tant que la récompense manque, `reward` vaut `null` et l'Elo est
 * celui du départ.
 */
export function composeGameResult(result: GameResult, parts: GameResultParts, now: number): GameResultView {
  const { reward, opponentReward, duel } = parts
  const eloDelta = reward?.ratingChange ?? 0
  const opponentEloDelta = opponentReward?.ratingChange ?? 0
  const rating = reward?.rating ?? Math.max(0, (result.rating ?? 0) + eloDelta)
  const topicXp = parts.topicProgress?.xp ?? 0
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
      peakRating: Math.max(duel?.peakRating ?? 0, rating),
      ratedGames: duel?.ratedGames ?? 0,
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
    opponentRating: opponentReward?.rating ?? Math.max(0, (result.opponentRating ?? 0) + opponentEloDelta),
    opponentEloDelta,
    opponentRated: opponentReward?.rated ?? false,
    topic: topicRefOf(result.topicId, parts.topic),
    opponent: result.botGame || !parts.opponent ? null : playerRef(parts.opponent, parts.opponentStatus, now),
    opponentId: result.opponentId,
    botDifficulty: result.botDifficulty,
    opponentDeleted: !result.botGame && parts.opponent === null,
    badges: (reward?.badges ?? []).map(badgeViewOf),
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

const playerRef = (profile: ProfileResponse, status: UserStatusResponse | null | undefined, now: number) => ({
  userId: profile.playerId,
  pseudonym: profile.pseudonym,
  avatarOptions: profile.avatarOptions,
  suspended: status ? isSuspendedAt(status, now) : false,
  premium: status ? isPremiumAt(status, now) : false,
})
