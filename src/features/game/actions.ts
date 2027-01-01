import { useAction } from '../../core/action/use-action.js'
import { isClientError } from '../../core/query/client.js'

/** Défier un joueur, ou demander une revanche depuis une partie (`201` : `{ challengeId }`). */
export const useIssueChallenge = () => useAction('post', '/api/challenges')
export const useCancelChallenge = () => useAction('delete', '/api/challenges/{challengeId}')
export const useAcceptChallenge = () => useAction('put', '/api/challenges/{challengeId}/acceptance')
export const useDeclineChallenge = () => useAction('put', '/api/challenges/{challengeId}/refusal')
export const useRemindChallenge = () => useAction('post', '/api/challenges/{challengeId}/reminders')

/** Ouvrir un salon partagé ou un entraînement contre le bot (`201` : `{ roomId }`). */
export const useCreateRoom = () => useAction('post', '/api/rooms')
export const useCancelRoom = () => useAction('delete', '/api/rooms/{roomId}')
export const useRemindRoom = () => useAction('post', '/api/rooms/{roomId}/reminders')

/**
 * Créer une recherche d'adversaire (`201` : `{ matchmakingId }`). Elle ne démarre qu'une fois son écran affiché
 * (`useSearchStart`).
 */
export const useCreateMatchmaking = () => useAction('post', '/api/matchmakings')

/** Jouer contre le joueur d'une recherche (`201` : `{ roomId }`, leur salon). `searchRefusalOf` dit pourquoi c'est refusé. */
export const useChooseSearch = () => useAction('post', '/api/matchmakings/{matchmakingId}/room', { immediate: true })
/** Jouer contre le joueur d'une partie rapide, de la même façon. */
export const useJoinQuickMatch = () => useAction('post', '/api/quick-matches/{quickMatchId}/room', { immediate: true })

/** Délai entre deux envois d'une réponse tant que la manche est ouverte ([parties](docs/api/parties.md)). */
export const ANSWER_RETRY_DELAY_MS = 2_500

/**
 * Répondre à une manche. Le serveur est idempotent par manche : une erreur réseau ou serveur est renvoyée toutes les
 * 2,5 s, quatre fois au plus ; une 4xx (manche close, échéance dépassée) ne l'est pas. Le score vient de l'état poussé.
 */
export const useAnswerRound = () =>
  useAction('put', '/api/games/{gameId}/rounds/{round}/answer', {
    retry: (failureCount, error) => failureCount < 4 && !isClientError(error),
    retryDelay: ANSWER_RETRY_DELAY_MS,
    immediate: true,
  })

/** Annoncer que l'écran peut jouer. Idempotente : une erreur réseau ou serveur est renvoyée deux fois. */
export const useReadyForGame = () =>
  useAction('put', '/api/games/{gameId}/ready', {
    retry: (failureCount, error) => failureCount < 2 && !isClientError(error),
    retryDelay: 500,
    immediate: true,
  })

export const useForfeitGame = () => useAction('put', '/api/games/{gameId}/forfeit', { immediate: true })
