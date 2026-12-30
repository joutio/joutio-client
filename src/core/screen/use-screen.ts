import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { request } from '../api/request.js'
import type { ApiParams, ApiPath, ApiResponse } from '../api/types.js'
import type { ScreenTrigger } from '../feed/signals.js'
import type { ApiError } from '../types/common.js'
import { useJoutio } from '../runtime/context.js'
import { screenKey } from './keys.js'

export interface ScreenOptions {
  /** Les signaux du fil qui font relire l'écran ([écrans](docs/api/ecrans.md)). */
  triggers: readonly ScreenTrigger[]
  /** `false` : rien n'est lu (paramètre pas encore connu). */
  enabled?: boolean
  /**
   * `route` (défaut) : un écran de la navigation, visible quand sa route l'est ; `app` : un écran de l'app entière
   * (l'entrée, la coque), lu hors de toute route et visible tant que l'app est au premier plan. Fixe pour un hook
   * d'écran : elle choisit le hook de visibilité de la plateforme.
   */
  scope?: 'route' | 'app'
}

/**
 * La visibilité d'un écran selon sa portée. Seul le hook de la portée est appelé : celui d'une route n'a de sens (et
 * n'existe, sur mobile) que dans l'arbre des routes. La portée d'un hook d'écran ne change jamais.
 */
export function useVisible(scope: ScreenOptions['scope'] = 'route'): boolean {
  const { useScreenVisible, useAppVisible } = useJoutio()
  const usePlatformVisible = scope === 'app' ? useAppVisible : useScreenVisible
  return usePlatformVisible()
}

/**
 * Un écran assemblé par le serveur (`GET /api/screens/…`) : lu à son ouverture, au retour au premier plan, et sur un signal
 * du fil qui le concerne tant qu'il est visible ; masqué, il ne se relit pas et se relira à son retour. Un changement de
 * paramètres garde l'écran précédent affiché pendant la lecture.
 */
export function useScreen<P extends ApiPath<'get'>>(
  path: P,
  params: ApiParams<'get', P>,
  { triggers, enabled = true, scope }: ScreenOptions,
): UseQueryResult<ApiResponse<'get', P>, ApiError> {
  const { http } = useJoutio()
  const visible = useVisible(scope)
  return useQuery({
    queryKey: screenKey(path, params),
    // Pas de `skipToken` : les observateurs d'une clé partagent sa requête, et un inactif en retirerait la lecture.
    queryFn: ({ signal }) => request(http, 'get', path, { ...params, signal }),
    enabled,
    meta: { triggers },
    subscribed: visible,
    placeholderData: (previous, previousQuery) => (previousQuery?.queryKey[1] === path ? previous : undefined),
  })
}
