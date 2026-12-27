import { useCallback, useEffect, useRef, useState } from 'react'
import { useAction } from '../../core/action/use-action.js'
import { isClientError } from '../../core/query/client.js'
import type { ApiError } from '../../core/types/common.js'
import type { useMatchmakingScreen } from './screens.js'

/** Délai avant le seul nouvel essai automatique d'un démarrage. */
export const START_RETRY_DELAY_MS = 1_500

/**
 * Pourquoi la recherche n'a pas démarré : `RETRY`, on peut redemander le même ticket ; `GONE`, il n'existe plus et il
 * en faut un autre ; `WITHDRAWN`, le sujet n'est plus jouable.
 */
export type SearchStartFailure = 'RETRY' | 'GONE' | 'WITHDRAWN'

const failureOf = (error: ApiError): SearchStartFailure => {
  if (error.type === 'urn:joutio:topic:unavailable') return 'WITHDRAWN'
  return error.type === 'urn:joutio:matchmaking:notFound' ? 'GONE' : 'RETRY'
}

/**
 * Démarre la recherche (`PREPARING`) une fois son écran montré (`shown`), avec un nouvel essai. L'état lu fait foi : un
 * échec n'est annoncé qu'après relecture, et seulement si la recherche attend toujours.
 */
export function useSearchStart(
  matchmakingId: string,
  screen: ReturnType<typeof useMatchmakingScreen>,
  { shown }: { shown: boolean },
) {
  const { mutate, isPending } = useAction('put', '/api/matchmakings/{matchmakingId}/search', {
    immediate: true,
    retry: (failureCount, error) => failureCount < 1 && !isClientError(error),
    retryDelay: START_RETRY_DELAY_MS,
  })
  const preparing = screen.data?.state.status === 'PREPARING'
  const { refetch } = screen
  const [failed, setFailed] = useState<{ matchmakingId: string; failure: SearchStartFailure } | null>(null)

  const send = useCallback(
    () =>
      mutate(
        { path: { matchmakingId } },
        {
          onSuccess: () => setFailed(null),
          onError: (error) => void refetch().finally(() => setFailed({ matchmakingId, failure: failureOf(error) })),
        },
      ),
    [matchmakingId, mutate, refetch],
  )

  const sent = useRef<string | null>(null)
  useEffect(() => {
    if (!shown || !preparing || sent.current === matchmakingId) return
    sent.current = matchmakingId
    send()
  }, [shown, preparing, matchmakingId, send])

  return {
    failure: preparing && failed?.matchmakingId === matchmakingId ? failed.failure : null,
    retrying: isPending,
    retry: send,
  }
}
