import { useAction } from '../../core/action/use-action.js'
import type { useMatchmakingScreen } from './screens.js'

/**
 * Arrêter la recherche sans quitter son écran, avant un entraînement : annulée d'abord, pour qu'aucun adversaire
 * n'arrive pendant que le salon du robot s'ouvre. `false` : un adversaire a été trouvé entre-temps, c'est lui que le
 * joueur affronte. Une recherche déjà terminée n'a rien à annuler.
 */
export function useSearchStop(matchmakingId: string, screen: ReturnType<typeof useMatchmakingScreen>) {
  const { mutateAsync } = useAction('delete', '/api/matchmakings/{matchmakingId}', { immediate: true })
  const status = screen.data?.state.status
  const { refetch } = screen
  return async () => {
    if (status === 'PREPARING' || status === 'SEARCHING') {
      await mutateAsync({ path: { matchmakingId } })
      const { data } = await refetch({ throwOnError: true })
      return data?.state.status !== 'COMPLETED'
    }
    return status !== 'COMPLETED'
  }
}
