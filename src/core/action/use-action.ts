import { useMutation, type UseMutationOptions, type UseMutationResult } from '@tanstack/react-query'
import { request } from '../api/request.js'
import type { ApiOptions, ApiParams, ApiPath, ApiResponse, OptionalWhenEmpty } from '../api/types.js'
import type { ApiError } from '../types/common.js'
import { useJoutio } from '../runtime/context.js'

type ActionMethod = 'post' | 'put' | 'delete'

/** Renvoi d'une action idempotente (réponse à une manche) : jamais sur une 4xx, que l'appelant exclut. */
export type ActionRetry = Pick<UseMutationOptions, 'retry' | 'retryDelay'>

/**
 * Une action REST du BFF (`POST`/`PUT`/`DELETE`), sans changement optimiste : le bouton attend la réponse, puis
 * l'écran se relit sur le signal du fil que l'action provoque. Une création renvoie l'identifiant créé.
 */
export function useAction<M extends ActionMethod, P extends ApiPath<M>>(
  method: M,
  path: P,
  retry: ActionRetry = {},
): UseMutationResult<ApiResponse<M, P>, ApiError, OptionalWhenEmpty<ApiParams<M, P>>> {
  const { http } = useJoutio()
  return useMutation({
    mutationKey: [method, path],
    mutationFn: (params) => request(http, method, path, (params ?? {}) as ApiOptions<M, P>),
    ...retry,
  })
}
