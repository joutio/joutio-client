import { useQuery } from '@tanstack/react-query'
import { request } from '../../core/api/request.js'
import type { ApiParams } from '../../core/api/types.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'
import type { ApiError } from '../../core/types/common.js'
import { isValidPseudonym, pseudonymKey } from './domain/pseudonym.js'
import type { PseudonymAvailability } from './types.js'

/** Mon profil. */
export const useProfileScreen = () =>
  useScreen(
    '/api/screens/profile',
    {},
    {
      triggers: ['PROFILE', 'COLLECTION', 'PROGRESSION', 'FOLLOWS', 'GAMES', 'GAME_GAINS'],
    },
  )

/** Les valeurs de départ du formulaire d'édition du profil. */
export const useProfileEditScreen = () => useScreen('/api/screens/profile/edit', {}, { triggers: ['PROFILE'] })

/** Les sujets joués, en pages. */
export const usePlayedTopicsScreen = () =>
  useScreenPages('/api/screens/profile/topics', {}, { triggers: ['PROGRESSION'], pageOf: (page) => page })

export type StreakWindow = NonNullable<ApiParams<'get', '/api/screens/profile/streak'>['query']>

/** La série et les jours joués d'une fenêtre (365 jours par défaut). */
export const useStreakScreen = (window: StreakWindow = {}) =>
  useScreen('/api/screens/profile/streak', { query: window }, { triggers: ['PROGRESSION'] })

/** Le Coffre : les articles possédés, prêtés par Premium ou à débloquer. */
export const useCollectionScreen = () =>
  useScreen('/api/screens/profile/collection', {}, { triggers: ['COLLECTION', 'PROGRESSION'] })

/** L'éditeur d'avatar : l'équipement et les articles qui ouvrent un style. */
export const useAvatarScreen = () => useScreen('/api/screens/avatar', {}, { triggers: ['COLLECTION', 'PROGRESSION'] })

export type HistoryFilters = NonNullable<ApiParams<'get', '/api/screens/history'>['query']>

/** Toutes les parties, filtrées, en pages ; `q` cherche dans le sujet joué et le pseudonyme de l'adversaire. */
export const useHistoryScreen = (filters: HistoryFilters) =>
  useScreenPages(
    '/api/screens/history',
    { query: filters },
    {
      triggers: ['GAMES', 'GAME_GAINS'],
      pageOf: (screen) => screen.matches,
    },
  )

export type TitlesFilters = NonNullable<ApiParams<'get', '/api/screens/titles'>['query']>

/** Tous les titres débloqués, en pages ; `q` cherche dans le titre et le nom du sujet. */
export const useTitlesScreen = (filters: TitlesFilters) =>
  useScreenPages(
    '/api/screens/titles',
    { query: filters },
    {
      triggers: ['COLLECTION', 'PROGRESSION'],
      pageOf: (screen) => screen.titles,
    },
  )

/** La fiche d'un joueur vue par le lecteur. */
export const usePlayerScreen = (playerId: string) =>
  useScreen(
    '/api/screens/players/{playerId}',
    { path: { playerId } },
    {
      triggers: [{ type: 'FOLLOWS', id: playerId }, { type: 'BLOCKS', id: playerId }, 'GAMES'],
    },
  )

export type SocialTab = NonNullable<NonNullable<ApiParams<'get', '/api/screens/social'>['query']>['tab']>
export type SocialSort = NonNullable<NonNullable<ApiParams<'get', '/api/screens/social'>['query']>['sort']>

/** Social : un onglet de personnes, trié sur la présence ou la date de l'abonnement, en pages ; `q` : ce que contient leur pseudonyme. */
export const useSocialScreen = (
  tab: SocialTab,
  { q, sort = 'PRESENCE', enabled = true }: { q?: string; sort?: SocialSort; enabled?: boolean } = {},
) =>
  useScreenPages(
    '/api/screens/social',
    { query: { tab, sort, ...(q && { q }) } },
    { triggers: ['FOLLOWS'], enabled, pageOf: (screen) => screen.players },
  )

/** Saisie minimale de la recherche globale. */
export const MIN_SEARCH_LENGTH = 2

/** La recherche globale : sujets et joueurs, relue à chaque saisie (temporisée par l'app). */
export const useSearchScreen = (q: string) =>
  useScreen('/api/screens/search', { query: { q } }, { triggers: [], enabled: q.trim().length >= MIN_SEARCH_LENGTH })

/** Le pseudonyme est-il libre ? Lu seulement pour un pseudonyme valide ; `isFetching` pendant la vérification. */
export function usePseudonymAvailability(pseudonym: string) {
  const { http } = useJoutio()
  // La clé est le pseudonyme tel que le serveur juge son unicité ; `http`, le client unique de l'app, n'en fait pas partie.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  return useQuery<PseudonymAvailability, ApiError>({
    queryKey: ['pseudonym-availability', pseudonymKey(pseudonym)],
    queryFn: ({ signal }) =>
      request(http, 'get', '/api/pseudonyms/{pseudonym}/availability', { path: { pseudonym }, signal }),
    enabled: isValidPseudonym(pseudonym),
  })
}
