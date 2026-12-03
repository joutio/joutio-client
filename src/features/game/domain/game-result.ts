import type { PlayerGameEntry } from '../../profile/types.js'
import type { GameOutcome, GameResult, GameResultRoundView, PlayerAnswer } from '../types.js'
import { BONUS_BASE_POINTS, FAST_ANSWER_MS, isBonusRound, NORMAL_BASE_POINTS } from './game-constants.js'
import type { GameResponse, GameRoundResponse } from './game-response.js'

/**
 * Le résultat de la partie vu par `playerId`, l'un de ses joueurs : scores orientés, décompte des points (base et
 * vitesse), bonnes réponses, réponses rapides, et les manches closes avec le snapshot de leur question.
 */
export function gameResultOf(game: GameResponse, playerId: string): GameResult {
  const first = playerId === game.player1Id
  const answers = game.rounds.map((round, index) => ({ answer: answerOf(round, first), bonus: isBonusRound(index) }))
  const correct = answers.filter(({ answer }) => answer?.correct)
  const basePoints = correct.reduce((sum, { bonus }) => sum + (bonus ? BONUS_BASE_POINTS : NORMAL_BASE_POINTS), 0)
  const mine = first ? game.player1Progress : game.player2Progress
  const theirs = first ? game.player2Progress : game.player1Progress
  return {
    gameId: game.gameId,
    topicId: game.topicId,
    playerId,
    opponentId: first ? game.player2Id : game.player1Id,
    status: game.status,
    myScore: first ? game.player1Score : game.player2Score,
    opponentScore: first ? game.player2Score : game.player1Score,
    winnerId: game.winnerId,
    botGame: game.opponent === 'BOT',
    botDifficulty: game.botDifficulty,
    basePoints,
    speedBonus: correct.reduce((sum, { answer }) => sum + (answer?.points ?? 0), 0) - basePoints,
    correctAnswers: correct.length,
    fastAnswers: correct.filter(({ answer }) => (answer?.timeMs ?? Infinity) < FAST_ANSWER_MS).length,
    answeredRounds: answers.filter(({ answer }) => answer).length,
    totalRounds: game.rounds.length,
    rating: mine?.rating ?? null,
    opponentRating: theirs?.rating ?? null,
    rounds: game.rounds.flatMap((round, index): GameResultRoundView[] =>
      round.status === 'CLOSED'
        ? [
            {
              round: round.round,
              questionId: round.questionId,
              questionText: round.questionText,
              answers: round.answers,
              translations: round.translations,
              imageUrl: round.imageUrl,
              imageAlt: round.imageAlt,
              bonus: isBonusRound(index),
              correctAnswer: round.correctAnswer,
              myAnswer: answerOf(round, first),
              opponentAnswer: answerOf(round, !first),
            },
          ]
        : [],
    ),
  }
}

function answerOf(round: GameRoundResponse, first: boolean): PlayerAnswer | null {
  const choice = first ? round.player1Choice : round.player2Choice
  if (!choice) return null
  return {
    choice,
    correct: choice === round.correctAnswer,
    points: first ? round.player1Points : round.player2Points,
    timeMs: (first ? round.player1TimeMs : round.player2TimeMs) ?? 0,
  }
}

/** Une partie de l'historique vue par `playerId` : adversaire, issue et scores orientés, jouée à sa fin (sinon créée). */
export function playerGameOf(game: GameResponse, playerId: string): Omit<PlayerGameEntry, 'xp'> {
  const first = playerId === game.player1Id
  return {
    gameId: game.gameId,
    topicId: game.topicId,
    opponentId: first ? game.player2Id : game.player1Id,
    opponentType: game.opponent,
    outcome: outcomeOf(game, playerId),
    myScore: first ? game.player1Score : game.player2Score,
    opponentScore: first ? game.player2Score : game.player1Score,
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
