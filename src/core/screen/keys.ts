import type { ApiParams, ApiPath } from '../api/types.js'

/** Racine des clés des écrans : la reconnexion du fil les relit toutes. */
export const SCREENS = 'screen' as const

/** La clé d'un écran : son chemin et ses paramètres. */
export const screenKey = <P extends ApiPath<'get'>>(path: P, params: ApiParams<'get', P>) =>
  [SCREENS, path, params] as const

/** La clé d'un écran en pages : distincte de sa lecture d'une page. */
export const screenPagesKey = <P extends ApiPath<'get'>>(path: P, params: ApiParams<'get', P>) =>
  [SCREENS, path, params, 'pages'] as const
