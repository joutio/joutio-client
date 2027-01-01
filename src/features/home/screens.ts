import type { ApiParams } from '../../core/api/types.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

/** La coque, sur tous les onglets : pastilles, revanche reçue, parties en cours, éclair. */
export const useShellScreen = () =>
  useScreen(
    '/api/screens/shell',
    {},
    { triggers: ['NOTIFICATIONS', 'CHALLENGES', 'ROOMS', 'GAMES', 'WORKSHOP', 'QUICK_MATCHES'], scope: 'app' },
  )

/** L'Accueil : en-tête du joueur et rails de sujets. */
export const useHomeScreen = () =>
  useScreen(
    '/api/screens/home',
    {},
    {
      triggers: ['ACCOUNT', 'PROFILE', 'PROGRESSION', 'SETTINGS', 'FOLLOWED_TOPICS'],
    },
  )

export type FollowedTopicsFilters = NonNullable<ApiParams<'get', '/api/screens/home/followed'>['query']>

/** L'onglet Suivis de l'Accueil, filtré par univers, en pages. */
export const useFollowedTopicsScreen = (filters: FollowedTopicsFilters) =>
  useScreenPages(
    '/api/screens/home/followed',
    { query: filters },
    {
      triggers: ['FOLLOWED_TOPICS'],
      pageOf: (screen) => screen.topics,
    },
  )
