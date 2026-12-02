import { useMutation } from '@tanstack/react-query'
import { optimistic, sendJoutioCommand, useJoutioCommand } from '../../../core/catalog/use-joutio-command.js'
import { isClientError } from '../../../core/query/client.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { abandonGameCommand, activeGamesQuery, answerQuestionCommand } from '../query/catalog.js'
import { gameKeys } from '../query/keys.js'
import type { AnswerQuestionCommand } from '../types.js'

/** Délai entre deux envois d'une réponse tant que la manche est ouverte (`parties.md`). */
export const ANSWER_RETRY_DELAY_MS = 2_500

/**
 * Réponse à une manche (`answer-question`). Le serveur est idempotent par manche : une erreur réseau ou serveur est
 * renvoyée toutes les 2,5 s, quatre fois au plus ; une 4xx (manche close, échéance dépassée) ne l'est pas. Le score
 * vient du flux de la partie, jamais d'ici.
 */
export function useAnswerQuestion(gameId: string) {
  const { http } = useJoutio()
  return useMutation({
    mutationKey: gameKeys.mutations.answer(gameId),
    mutationFn: (answer: AnswerQuestionCommand) =>
      sendJoutioCommand(http, answerQuestionCommand, { gameId, ...answer }),
    retry: (failureCount, error) => failureCount < 4 && !isClientError(error),
    retryDelay: ANSWER_RETRY_DELAY_MS,
  })
}

/** Abandonne la partie (`{ gameId }`) : elle quitte tout de suite les parties en cours, jusqu'à sa sortie poussée. */
export function useAbandonGame(userId: string) {
  return useJoutioCommand(abandonGameCommand, {
    optimistic: ({ gameId }) => [
      optimistic(activeGamesQuery, userId, (list) => ({
        ...list,
        games: list.games.filter((game) => game.gameId !== gameId),
      })),
    ],
  })
}
