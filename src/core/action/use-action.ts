import { useMutation, useQueryClient, type UseMutationOptions, type UseMutationResult } from '@tanstack/react-query'
import { request } from '../api/request.js'
import type { ApiOptions, ApiParams, ApiPath, ApiResponse, OptionalWhenEmpty } from '../api/types.js'
import type { ApiError } from '../types/common.js'
import { useJoutio } from '../runtime/context.js'
import { holdPending } from './hold.js'

type ActionMethod = 'post' | 'put' | 'delete'

/**
 * `retry` : renvoi d'une action idempotente (réponse à une manche), jamais sur une 4xx, que l'appelant exclut ; `scope` :
 * les actions de même portée partent l'une après l'autre. `immediate` : sans durée minimale d'attente, pour le jeu en
 * cours (réponse, abandon), la sortie d'une file ou d'un salon et les envois que personne n'attend.
 */
export type ActionOptions = Pick<UseMutationOptions, 'retry' | 'retryDelay' | 'scope'> & { immediate?: boolean }

/**
 * Une action REST du serveur (`POST`/`PUT`/`DELETE`), sans changement optimiste : le bouton attend la réponse, puis
 * l'écran se relit sur le signal du fil que l'action provoque. Une création renvoie l'identifiant créé. L'attente dure au
 * moins `MIN_PENDING_MS` (`hold.ts`).
 */
export function useAction<M extends ActionMethod, P extends ApiPath<M>>(
  method: M,
  path: P,
  options: ActionOptions = {},
): UseMutationResult<ApiResponse<M, P>, ApiError, OptionalWhenEmpty<ApiParams<M, P>>> {
  const { http } = useJoutio()
  const queryClient = useQueryClient()
  const { immediate, ...mutation } = options
  return useMutation({
    mutationKey: [method, path],
    mutationFn: (params) => {
      const send = () => request(http, method, path, (params ?? {}) as ApiOptions<M, P>)
      return immediate ? send() : holdPending(queryClient, send)
    },
    ...mutation,
  })
}
