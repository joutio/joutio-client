import type { ApiParams } from '../../core/api/types.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

export type TopicsFilters = NonNullable<ApiParams<'get', '/api/screens/topics'>['query']>
/** Tri du catalogue (`MOST_PLAYED` par défaut côté serveur). */
export type TopicSort = NonNullable<TopicsFilters['sort']>
/** Portée « Mes thèmes » (`ALL` par défaut côté serveur). */
export type TopicScope = NonNullable<TopicsFilters['scope']>

/** Le catalogue des sujets : saisie, univers, portée, tri, en pages. */
export const useTopicsScreen = (filters: TopicsFilters, { enabled = true }: { enabled?: boolean } = {}) =>
  useScreenPages(
    '/api/screens/topics',
    { query: filters },
    { triggers: ['FOLLOWED_TOPICS'], enabled, pageOf: (screen) => screen.topics },
  )

export type StaffTopicsFilters = NonNullable<ApiParams<'get', '/api/admin/screens/topics'>['query']>

/** L'onglet Sujets du staff : le même catalogue, brouillons compris, avec ce qui attend sur chaque sujet. */
export const useStaffTopicsScreen = (filters: StaffTopicsFilters, { enabled = true }: { enabled?: boolean } = {}) =>
  useScreenPages(
    '/api/admin/screens/topics',
    { query: filters },
    { triggers: ['MODERATION', 'FOLLOWED_TOPICS'], enabled, pageOf: (screen) => screen.topics },
  )

/** La fiche d'un sujet, relue quand le joueur le suit ou ne le suit plus, et à chaque part comptée d'une partie. */
export const useTopicScreen = (topicId: string) =>
  useScreen(
    '/api/screens/topics/{topicId}',
    { path: { topicId } },
    {
      triggers: [{ type: 'FOLLOWED_TOPICS', id: topicId }, 'PROGRESSION', 'COLLECTION', 'GAMES', 'GAME_GAINS'],
    },
  )

export type LeaderboardFilters = NonNullable<ApiParams<'get', '/api/screens/topics/{topicId}/leaderboard'>['query']>
/** Période d'un classement (`ALL_TIME` par défaut côté serveur). */
export type LeaderboardPeriod = NonNullable<LeaderboardFilters['period']>
/** Portée d'un classement (`WORLD` par défaut côté serveur). */
export type LeaderboardScope = NonNullable<LeaderboardFilters['scope']>

/** Joueurs par page, podium compris : assez peu pour que la ligne du joueur, en fin de liste, reste proche. */
const LEADERBOARD_PAGE_SIZE = 10

/** Tous les classements d'un sujet, en pages. */
export const useLeaderboardScreen = (topicId: string, filters: LeaderboardFilters) =>
  useScreenPages(
    '/api/screens/topics/{topicId}/leaderboard',
    { path: { topicId }, query: { size: LEADERBOARD_PAGE_SIZE, ...filters } },
    {
      triggers: ['GAME_GAINS'],
      pageOf: (screen) => screen.rows,
    },
  )
