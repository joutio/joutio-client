import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** La partie telle que game la sert (`game`) : l'état du duel, versionné. */
export type GameResponse = QueryPayload<'game'>
/** Un joueur de la partie, par place (`PLAYER_1`, `PLAYER_2`) : nom, type, Elo au départ, score. */
export type GameParticipantResponse = GameResponse['participants'][number]
/** La place d'un joueur dans la partie. */
export type ParticipantId = GameParticipantResponse['participantId']
/** Une manche de la partie, avec le snapshot de sa question. */
export type GameRoundResponse = GameResponse['rounds'][number]
/** La réponse d'un joueur à une manche (`choice` vide : manche expirée sans réponse). */
export type RoundAnswerResponse = GameRoundResponse['answers'][number]
/** Contenu d'une question dans une langue. */
export type RoundQuestionTranslation = GameRoundResponse['translations'][string]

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
