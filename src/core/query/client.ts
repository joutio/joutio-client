import { QueryClient, type QueryClientConfig } from '@tanstack/react-query'
import type { ApiError } from '../types/common.js'

/** Une 4xx est définitive : rejouer ne changerait pas la réponse. */
export const isClientError = (error: unknown) => {
  const status = (error as Partial<ApiError> | null)?.statusCode
  return typeof status === 'number' && status >= 400 && status < 500
}

/** Une seule nouvelle tentative, et jamais sur une 4xx. */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  return failureCount < 1 && !isClientError(error)
}

/**
 * Politique des deux apps (`docs/frontend/donnees-et-etat.md`) : un écran est toujours périmé, il se relit à son
 * ouverture, au retour au premier plan (le `focusManager` branché par l'app) et sur un signal du fil. La reconnexion
 * du réseau ne relit rien d'elle-même : c'est la reconnexion du fil qui relit les écrans.
 */
export const queryClientDefaults = {
  queries: {
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchOnReconnect: false,
    retry: shouldRetry,
  },
  mutations: { retry: false },
} satisfies NonNullable<QueryClientConfig['defaultOptions']>

export function createJoutioQueryClient(config: Omit<QueryClientConfig, 'defaultOptions'> = {}): QueryClient {
  return new QueryClient({ ...config, defaultOptions: queryClientDefaults })
}
