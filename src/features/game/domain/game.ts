import type { GameRoundPhase, GameRoundState, GameState, PlayerAnswer } from '../types.js'
import { isBonusRound } from './game-constants.js'
import {
  answerOf,
  defaultContentOf,
  participantOf,
  type GameParticipantResponse,
  type GameResponse,
  type GameRoundResponse,
} from './game-response.js'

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
    const first = participantOf(game, 'PLAYER_1')
    const second = participantOf(game, 'PLAYER_2')
    return new Game({
      gameId: game.gameId,
      topicId: game.topicId,
      player1Id: first?.playerId ?? null,
      player1Name: first?.name ?? null,
      player2Id: second?.playerId ?? null,
      player2Name: second?.name ?? null,
      player2Type: second?.type ?? null,
      botDifficulty: game.botDifficulty,
      questionImageUrls: game.rounds.flatMap((round) => (round.imageUrl ? [round.imageUrl] : [])),
      firstRoundAt: game.firstRoundAt,
      status: game.status,
      rounds: Object.fromEntries(
        game.rounds.flatMap((round, index) =>
          round.status === 'CREATED'
            ? []
            : [[round.round, roundOf(round, [first, second], isBonusRound(index))] as const],
        ),
      ),
      player1Score: first?.score ?? 0,
      player2Score: second?.score ?? 0,
      winnerId: game.winnerId,
      forfeiterId: game.forfeiterId,
      canceledReason: game.cancelReason,
    })
  }
}

function roundOf(
  round: GameRoundResponse,
  players: readonly (GameParticipantResponse | null)[],
  bonus: boolean,
): GameRoundState {
  const closed = round.status === 'CLOSED'
  const content = defaultContentOf(round)
  return {
    round: round.round,
    questionId: round.questionId,
    questionText: content.text,
    imageUrl: round.imageUrl,
    imageAlt: content.imageAlt,
    difficulty: round.difficulty,
    answers: content.answers,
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
    playerAnswers: Object.fromEntries(players.flatMap((player) => playerAnswerOf(round, player))),
  }
}

function playerAnswerOf(round: GameRoundResponse, player: GameParticipantResponse | null): [string, PlayerAnswer][] {
  if (!player) return []
  const answer = answerOf(round, player.participantId)
  if (!answer?.choice) return []
  const playerAnswer: PlayerAnswer = {
    choice: answer.choice,
    correct: answer.choice === round.correctAnswer,
    points: answer.points,
    timeMs: answer.timeMs,
  }
  return [[player.playerId, playerAnswer]]
}
