import { catalogCommand, catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import { onGameEvent } from '../domain/game-response.js'

/** Les ressources des parties au catalogue du BFF (ADR 0002). */

/** Une partie (`game`, game) : la partie servie, puis ses événements du domaine. */
export const gameQuery = catalogQuery('game', onGameEvent)

/** La récompense d'un duel (`game-reward`, profile), clé `lecteur:partie` : valeur entière poussée. */
export const gameRewardQuery = catalogResource('game-reward')

export const answerQuestionCommand = catalogCommand('answer-question')
export const abandonGameCommand = catalogCommand('abandon-game')
