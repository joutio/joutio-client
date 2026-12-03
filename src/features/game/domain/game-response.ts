import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** La partie telle que game la sert (`game`) : l'état du duel, versionné par la séquence de son dernier événement. */
export type GameResponse = QueryPayload<'game'>
/** Une manche de la partie, avec le snapshot de sa question. */
export type GameRoundResponse = GameResponse['rounds'][number]
/** Un événement de la partie (`type` : le nom de l'événement du domaine), poussé après la valeur. */
export type GameEvent = QueryEventOf<'game'>
/** Contenu d'une question dans une langue. */
export type RoundQuestionTranslation = GameRoundResponse['translations'][string]

/**
 * La partie après `event` : la même application que `Game.apply` côté serveur. La création n'arrive jamais après la
 * valeur (une partie inconnue est relue), elle la laisse donc intacte.
 */
export function onGameEvent(game: GameResponse, event: GameEvent): GameResponse {
  switch (event.type) {
    case 'GameCreatedEvent':
      return game
    case 'GameStartedEvent':
      return {
        ...game,
        status: 'IN_PROGRESS',
        startedAt: event.payload.startedAt,
        firstRoundAt: event.payload.firstRoundAt,
      }
    case 'RoundStartedEvent': {
      const { shownAt, revealAt } = event.payload
      return withRound(game, event.payload.round, (round) => ({
        ...round,
        status: 'QUESTION_SHOWN',
        shownAt,
        revealAt,
      }))
    }
    case 'QuestionRevealedEvent': {
      const { revealedAt, answerDeadlineAt } = event.payload
      return withRound(game, event.payload.round, (round) => ({
        ...round,
        status: 'ANSWERABLE',
        revealedAt,
        answerDeadlineAt,
      }))
    }
    case 'QuestionAnsweredEvent': {
      const { playerId, choice, pointsEarned, timeMs } = event.payload
      const first = playerId === game.player1Id
      const next = withRound(game, event.payload.round, (round) =>
        first
          ? { ...round, player1Choice: choice, player1Points: pointsEarned, player1TimeMs: timeMs }
          : { ...round, player2Choice: choice, player2Points: pointsEarned, player2TimeMs: timeMs },
      )
      return {
        ...next,
        player1Score: next.rounds.reduce((sum, round) => sum + round.player1Points, 0),
        player2Score: next.rounds.reduce((sum, round) => sum + round.player2Points, 0),
      }
    }
    case 'RoundClosedEvent': {
      const { closedAt, nextRoundAt } = event.payload
      return withRound(game, event.payload.closedRound, (round) => ({
        ...round,
        status: 'CLOSED',
        closedAt,
        nextRoundAt,
      }))
    }
    case 'GameForfeitedEvent':
      return { ...game, forfeiterId: event.payload.forfeiterId }
    case 'GameEndedEvent':
      return {
        ...game,
        status: 'FINISHED',
        winnerId: event.payload.winnerId,
        player1Score: event.payload.player1FinalScore,
        player2Score: event.payload.player2FinalScore,
        endedAt: event.payload.endedAt,
      }
    case 'GameCancelledEvent':
      return { ...game, status: 'CANCELED', cancelReason: event.payload.reason }
  }
}

function withRound(
  game: GameResponse,
  type: GameRoundResponse['round'],
  change: (round: GameRoundResponse) => GameRoundResponse,
): GameResponse {
  return { ...game, rounds: game.rounds.map((round) => (round.round === type ? change(round) : round)) }
}
