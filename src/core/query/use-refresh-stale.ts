import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

/**
 * Relit les lectures affichées devenues périmées : les lectures `READ_ON_OPEN` et celles qu'un changement a rendues
 * périmées. Pour une app dont les écrans restent montés (onglets natifs) : « à l'ouverture » n'y coïncide pas avec le
 * montage, l'app l'appelle donc au retour au premier plan. Pas à un changement d'onglet : toutes les lectures des
 * onglets montés sont actives, la bascule les relirait toutes.
 */
export function useRefreshStale() {
  const client = useQueryClient()
  return useCallback(() => {
    void client.refetchQueries({ type: 'active', stale: true }, { cancelRefetch: false })
  }, [client])
}
