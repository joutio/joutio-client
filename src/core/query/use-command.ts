import { useMutation, type MutationKey } from '@tanstack/react-query'
import { useJoutio, type JoutioRuntime } from '../runtime/context.js'

/**
 * Appel REST hors catalogue (connexion chez identity, média, jeton), sans changement optimiste possible : la donnée vient
 * du serveur.
 */
export function useCommand<TVariables, TData = void>(
  mutationKey: MutationKey,
  mutationFn: (variables: TVariables, runtime: JoutioRuntime) => Promise<TData>,
) {
  const runtime = useJoutio()
  return useMutation<TData, Error, TVariables>({
    mutationKey,
    mutationFn: (variables) => mutationFn(variables, runtime),
  })
}
