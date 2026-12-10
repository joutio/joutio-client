import type { PlayerGameEntry } from '../../profile/types.js'
import type { GameOutcome, GameResult, GameResultRoundView, PlayerAnswer } from '../types.js'
import { BONUS_BASE_POINTS, FAST_ANSWER_MS, isBonusRound, NORMAL_BASE_POINTS } from './game-constants.js'
import {
  answerOf as roundAnswerOf,
  defaultContentOf,
  isBotGame,
  opponentOf,
  playerOf,
  type GameResponse,
  type GameRoundResponse,
  type ParticipantId,
} from './game-response.js'

/**
 * Le résultat de la partie vu par `playerId`, l'un de ses joueurs : scores orientés, décompte des points (base et
 * vitesse), bonnes réponses, réponses rapides, et les manches closes avec le snapshot de leur question.
 */
export function gameResultOf(game: GameResponse, playerId: string): GameResult {
  const me = playerOf(game, playerId)
  const opponent = opponentOf(game, playerId)
  const answers = game.rounds.map((round, index) => ({
    answer: answerOf(round, me?.participantId),
    bonus: isBonusRound(index),
  }))
  const correct = answers.filter(({ answer }) => answer?.correct)
  const basePoints = correct.reduce((sum, { bonus }) => sum + (bonus ? BONUS_BASE_POINTS : NORMAL_BASE_POINTS), 0)
  return {
    gameId: game.gameId,
    topicId: game.topicId,
    playerId,
    opponentId: opponent?.playerId ?? null,
    status: game.status,
    myScore: me?.score ?? 0,
    opponentScore: opponent?.score ?? 0,
    winnerId: game.winnerId,
    botGame: isBotGame(game),
    botDifficulty: game.botDifficulty,
    basePoints,
    speedBonus: correct.reduce((sum, { answer }) => sum + (answer?.points ?? 0), 0) - basePoints,
    correctAnswers: correct.length,
    fastAnswers: correct.filter(({ answer }) => (answer?.timeMs ?? Infinity) < FAST_ANSWER_MS).length,
    answeredRounds: answers.filter(({ answer }) => answer).length,
    totalRounds: game.rounds.length,
    rating: me?.progress ?? null,
    opponentRating: opponent?.progress ?? null,
    rounds: game.rounds.flatMap((round, index): GameResultRoundView[] => {
      if (round.status !== 'CLOSED') return []
      const content = defaultContentOf(round)
      return [
        {
          round: round.round,
          questionId: round.questionId,
          questionText: content.text,
          answers: content.answers,
          translations: round.translations,
          imageUrl: round.imageUrl,
          imageAlt: content.imageAlt,
          bonus: isBonusRound(index),
          correctAnswer: round.correctAnswer,
          myAnswer: answerOf(round, me?.participantId),
          opponentAnswer: answerOf(round, opponent?.participantId),
        },
      ]
    }),
  }
}

function answerOf(round: GameRoundResponse, participantId: ParticipantId | undefined): PlayerAnswer | null {
  const answer = roundAnswerOf(round, participantId)
  if (!answer?.choice) return null
  return {
    choice: answer.choice,
    correct: answer.choice === round.correctAnswer,
    points: answer.points,
    timeMs: answer.timeMs,
  }
}

/** Une partie de l'historique vue par `playerId` : adversaire, issue et scores orientés, jouée à sa fin (sinon créée). */
export function playerGameOf(game: GameResponse, playerId: string): Omit<PlayerGameEntry, 'xp'> {
  const me = playerOf(game, playerId)
  const opponent = opponentOf(game, playerId)
  return {
    gameId: game.gameId,
    topicId: game.topicId,
    opponentId: opponent?.playerId ?? null,
    opponentType: opponent?.type ?? 'HUMAN',
    outcome: outcomeOf(game, playerId),
    myScore: me?.score ?? 0,
    opponentScore: opponent?.score ?? 0,
    playedAt: game.endedAt ?? game.createdAt,
  }
}

function outcomeOf(game: GameResponse, playerId: string): GameOutcome {
  switch (game.status) {
    case 'IN_PROGRESS':
      return 'IN_PROGRESS'
    case 'CANCELED':
      return 'CANCELLED'
    case 'FINISHED':
      return game.winnerId === null ? 'DRAW' : game.winnerId === playerId ? 'WIN' : 'LOSS'
  }
}
