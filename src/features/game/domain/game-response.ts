import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** La partie telle que game la sert (`game`) : l'état du duel, versionné par la séquence de son dernier événement. */
export type GameResponse = QueryPayload<'game'>
/** Un joueur de la partie, par place (`PLAYER_1`, `PLAYER_2`) : nom, type, Elo au départ, score. */
export type GameParticipantResponse = GameResponse['participants'][number]
/** La place d'un joueur dans la partie. */
export type ParticipantId = GameParticipantResponse['participantId']
/** Une manche de la partie, avec le snapshot de sa question. */
export type GameRoundResponse = GameResponse['rounds'][number]
/** La réponse d'un joueur à une manche (`choice` vide : manche expirée sans réponse). */
export type RoundAnswerResponse = GameRoundResponse['answers'][number]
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
    case 'QuestionAnsweredEvent':
      return answered(game, event.payload)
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
        endedAt: event.payload.endedAt,
      }
    case 'GameCancelledEvent':
      return { ...game, status: 'CANCELED', cancelReason: event.payload.reason }
  }
}

type QuestionAnswered = Extract<GameEvent, { type: 'QuestionAnsweredEvent' }>['payload']

/** La réponse ajoutée à sa manche, ses points au score du joueur. */
function answered(game: GameResponse, event: QuestionAnswered): GameResponse {
  const player = game.participants.find((participant) => participant.playerId === event.playerId)
  if (!player) return game
  const answer: RoundAnswerResponse = {
    participantId: player.participantId,
    choice: event.choice,
    points: event.pointsEarned,
    timeMs: event.timeMs,
  }
  const next = withRound(game, event.round, (round) => ({ ...round, answers: [...round.answers, answer] }))
  const participants = game.participants.map((participant) =>
    participant.participantId === player.participantId
      ? { ...participant, score: participant.score + event.pointsEarned }
      : participant,
  )
  return { ...next, participants }
}

function withRound(
  game: GameResponse,
  type: GameRoundResponse['round'],
  change: (round: GameRoundResponse) => GameRoundResponse,
): GameResponse {
  return { ...game, rounds: game.rounds.map((round) => (round.round === type ? change(round) : round)) }
}

/** Le joueur à la place `participantId` ; `null` dans une partie mal formée. */
export function participantOf(game: GameResponse, participantId: ParticipantId): GameParticipantResponse | null {
  return game.participants.find((participant) => participant.participantId === participantId) ?? null
}

/** Le joueur `playerId` dans la partie ; `null` s'il n'y joue pas. */
export function playerOf(game: GameResponse, playerId: string): GameParticipantResponse | null {
  return game.participants.find((participant) => participant.playerId === playerId) ?? null
}

/** L'autre joueur que `playerId` ; le second joueur pour un lecteur qui n'y joue pas. */
export function opponentOf(game: GameResponse, playerId: string): GameParticipantResponse | null {
  return game.participants.find((participant) => participant.playerId !== playerId) ?? null
}

/** Partie d'entraînement : l'un des joueurs est le bot. */
export const isBotGame = (game: GameResponse): boolean =>
  game.participants.some((participant) => participant.type === 'BOT')

/** La réponse du joueur `participantId` à la manche ; `null` tant qu'il n'a pas répondu. */
export function answerOf(
  round: GameRoundResponse,
  participantId: ParticipantId | undefined,
): RoundAnswerResponse | null {
  return round.answers.find((answer) => answer.participantId === participantId) ?? null
}

/** Langue affichée par défaut d'une question : le français, sinon la première langue servie. */
const DEFAULT_LANGUAGE = 'fr'

/** Le contenu de la question dans la langue par défaut : texte, réponses par lettre, description de l'image. */
export function defaultContentOf(round: GameRoundResponse): {
  text: string
  answers: Record<string, string>
  imageAlt: string | null
} {
  const content = round.translations[DEFAULT_LANGUAGE] ?? Object.values(round.translations)[0]
  return {
    text: content?.text ?? '',
    answers: content?.answers ?? {},
    imageAlt: content?.imageAlt ?? null,
  }
}
