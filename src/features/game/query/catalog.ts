import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'

/** Les ressources des parties au catalogue du BFF (ADR 0002). */

/** Une partie (`game`, game) : la partie servie. */
export const gameQuery = catalogQuery('game')

/** Ce qu'une partie a rapporté à un joueur (`game-reward`, progression), clé `joueur:partie`. */
export const gameRewardQuery = catalogQuery('game-reward')

export const answerQuestionCommand = catalogCommand('answer-question')
export const abandonGameCommand = catalogCommand('abandon-game')
