import type { GameRoundPhase, GameRoundState, GameState, PlayerAnswer } from '../types.js'
import { isBonusRound } from './game-constants.js'
import type { GameResponse, GameRoundResponse } from './game-response.js'

/**
 * Modèle client d'une partie, lu dans la partie servie par game (`game`, tenue par ses événements) : les manches
 * affichées par nom, les réponses par joueur. La bonne réponse n'apparaît qu'à la clôture de la manche.
 */
export class Game implements GameState {
  declare readonly gameId: string
  declare readonly topicId: string | null
  declare readonly player1Id: string | null
  declare readonly player1Name: string | null
  declare readonly player2Id: string | null
  declare readonly player2Name: string | null
  declare readonly player2Type: string | null
  declare readonly botDifficulty: string | null
  declare readonly questionImageUrls: string[]
  declare readonly firstRoundAt: string | null
  declare readonly status: GameState['status']
  declare readonly rounds: Record<string, GameRoundState>
  declare readonly player1Score: number
  declare readonly player2Score: number
  declare readonly winnerId: string | null
  declare readonly forfeiterId: string | null
  declare readonly canceledReason: string | null

  private constructor(fields: GameState) {
    Object.assign(this, fields)
  }

  /** La partie servie par game, vue par l'arène. */
  static of(game: GameResponse): Game {
    return new Game({
      gameId: game.gameId,
      topicId: game.topicId,
      player1Id: game.player1Id,
      player1Name: game.player1Name,
      player2Id: game.player2Id,
      player2Name: game.player2Name,
      player2Type: game.opponent,
      botDifficulty: game.botDifficulty,
      questionImageUrls: game.rounds.flatMap((round) => (round.imageUrl ? [round.imageUrl] : [])),
      firstRoundAt: game.firstRoundAt,
      status: game.status,
      rounds: Object.fromEntries(
        game.rounds.flatMap((round, index) =>
          round.status === 'CREATED' ? [] : [[round.round, roundOf(game, round, isBonusRound(index))] as const],
        ),
      ),
      player1Score: game.player1Score,
      player2Score: game.player2Score,
      winnerId: game.winnerId,
      forfeiterId: game.forfeiterId,
      canceledReason: game.cancelReason,
    })
  }
}

function roundOf(game: GameResponse, round: GameRoundResponse, bonus: boolean): GameRoundState {
  const closed = round.status === 'CLOSED'
  return {
    round: round.round,
    questionId: round.questionId,
    questionText: round.questionText,
    imageUrl: round.imageUrl,
    imageAlt: round.imageAlt,
    difficulty: round.difficulty,
    answers: round.answers,
    translations: round.translations,
    bonus,
    phase: round.status as GameRoundPhase,
    shownAt: round.shownAt,
    revealAt: round.revealAt,
    revealedAt: round.revealedAt,
    answerDeadlineAt: round.answerDeadlineAt,
    closedAt: round.closedAt,
    nextRoundAt: round.nextRoundAt,
    correctAnswer: closed ? round.correctAnswer : null,
    playerAnswers: {
      ...answerOf(game.player1Id, round.player1Choice, round.player1Points, round.player1TimeMs, round.correctAnswer),
      ...answerOf(game.player2Id, round.player2Choice, round.player2Points, round.player2TimeMs, round.correctAnswer),
    },
  }
}

function answerOf(
  playerId: string | null,
  choice: string | null,
  points: number,
  timeMs: number | null,
  correctAnswer: string,
): Record<string, PlayerAnswer> {
  return playerId && choice
    ? { [playerId]: { choice, correct: choice === correctAnswer, points, timeMs: timeMs ?? 0 } }
    : {}
}
