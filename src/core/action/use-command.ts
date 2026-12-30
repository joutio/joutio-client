import { useMutation, useQueryClient, type UseMutationOptions, type UseMutationResult } from '@tanstack/react-query'
import { holdPending } from './hold.js'

/**
 * Une commande hors du contrat du serveur, que l'app exécute elle-même : la connexion par identity (code, Google,
 * Facebook, actions demandées avant tout jeton). Comme `useAction`, elle ne touche à aucune lecture du cache ; l'app y
 * lit seulement l'attente et l'erreur.
 *
 * Ce qui change d'écran (ouvrir ou fermer la session, naviguer) va dans `after`, pas dans `run` : ces retours attendent la
 * durée minimale et l'action reste en attente tant qu'ils courent.
 */
export function useCommand<Variables = void, Data = void, Failure = Error>(
  run: (variables: Variables) => Promise<Data>,
  after: Pick<UseMutationOptions<Data, Failure, Variables>, 'onSuccess' | 'onError' | 'onSettled'> = {},
): UseMutationResult<Data, Failure, Variables> {
  const queryClient = useQueryClient()
  return useMutation<Data, Failure, Variables>({
    mutationFn: (variables) => holdPending(queryClient, () => run(variables)),
    ...after,
  })
}
