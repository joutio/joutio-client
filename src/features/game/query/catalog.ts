import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { onGameRewardEvent } from '../domain/game-resources.js'
import { onGameEvent } from '../domain/game-response.js'

/** Les ressources des parties au catalogue du BFF (ADR 0002). */

/** Une partie (`game`, game) : la partie servie, puis ses événements du domaine. */
export const gameQuery = catalogQuery('game', onGameEvent)

/** Ce qu'une partie a rapporté à un joueur (`game-reward`, progression), clé `joueur:partie`. */
export const gameRewardQuery = catalogQuery('game-reward', onGameRewardEvent)

export const answerQuestionCommand = catalogCommand('answer-question')
export const abandonGameCommand = catalogCommand('abandon-game')
