import { useMutation, type UseMutationResult } from '@tanstack/react-query'

/**
 * Une commande hors du contrat du BFF, que l'app exécute elle-même : la connexion par identity (code, Google,
 * Facebook, actions demandées avant tout jeton). Comme `useAction`, elle ne touche à aucune lecture du cache ; l'app y
 * lit seulement l'attente et l'erreur.
 */
export function useCommand<Variables = void, Data = void, Failure = Error>(
  run: (variables: Variables) => Promise<Data>,
): UseMutationResult<Data, Failure, Variables> {
  return useMutation<Data, Failure, Variables>({ mutationFn: run })
}
