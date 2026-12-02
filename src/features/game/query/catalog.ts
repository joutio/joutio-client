import { catalogCommand, catalogQuery, catalogResource } from '../../../core/catalog/catalog.js'
import { onActiveGamesEvent } from '../domain/game-resources.js'

/** Les ressources des parties au catalogue du BFF (ADR 0002). */

/** Les parties en cours d'un joueur (`active-games`, game) : entrées et sorties poussées. */
export const activeGamesQuery = catalogQuery('active-games', onActiveGamesEvent)

/** La récompense d'un duel (`game-reward`, profile), clé `lecteur:partie` : valeur entière poussée. */
export const gameRewardQuery = catalogResource('game-reward')

export const answerQuestionCommand = catalogCommand('answer-question')
export const abandonGameCommand = catalogCommand('abandon-game')
