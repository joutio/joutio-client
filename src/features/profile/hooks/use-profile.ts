import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { followCountsQuery, relationQuery } from '../../social/query/catalog.js'
import { relationKey } from '../../social/domain/relation-resource.js'
import { topicQuery } from '../../topics/query/catalog.js'
import { topicRefOf } from '../../topics/domain/topic-resource.js'
import { composePlayer } from '../domain/player-sheet.js'
import { isPremiumAt, isSuspendedAt } from '../domain/player-resources.js'
import type { GameHistoryItemView, HistoryFilters, TitlesView, TopicStatView, UserRefView } from '../types.js'
import { playerStatusQuery, presenceQuery, profileQuery, progressionQuery } from '../query/catalog.js'
import { profileQueries } from '../query/queries.js'

/** Le profil public d'un joueur (`profile`) : pseudonyme, avatar, pays, bio, bannière, titre porté. */
export function useProfile(userId: string | null | undefined) {
  return useJoutioQuery(profileQuery, userId)
}

/** La progression publique d'un joueur (`progression`) : Elo, badges, bilan des duels. */
export function useProgression(userId: string | null | undefined) {
  return useJoutioQuery(progressionQuery, userId)
}

/** La présence d'un joueur (`presence`). */
export function usePresence(userId: string | null | undefined) {
  return useJoutioQuery(presenceQuery, userId)
}

/** Ce que les autres voient du compte d'un joueur (`player-status`) : suspendu, Premium. */
export function usePlayerStatus(userId: string | null | undefined) {
  return useJoutioQuery(playerStatusQuery, userId)
}

/** La référence courte d'un joueur (pseudonyme, avatar, Premium, suspension), composée de `profile` et `player-status`. */
export function usePlayerRef(userId: string | null | undefined) {
  const { clock } = useJoutio()
  const profile = useJoutioQuery(profileQuery, userId)
  const status = useJoutioQuery(playerStatusQuery, userId)
  const data = useMemo<UserRefView | undefined>(() => {
    if (!profile.data) return undefined
    const now = clock()
    return {
      userId: profile.data.userId,
      pseudonym: profile.data.pseudonym,
      avatarOptions: profile.data.avatarOptions,
      suspended: status.data ? isSuspendedAt(status.data, now) : false,
      premium: status.data ? isPremiumAt(status.data, now) : false,
    }
  }, [profile.data, status.data, clock])
  return { data }
}

/**
 * La fiche d'un joueur vue par `viewerId`, composée de ses ressources (profil, progression, compteurs, présence,
 * statut, relation), chacune tenue par ses événements : aucune relecture. `data` : `undefined` tant que l'une manque.
 */
export function usePlayerProfile(userId: string | undefined, viewerId: string | undefined) {
  const { clock } = useJoutio()
  const profile = useJoutioQuery(profileQuery, userId)
  const progression = useJoutioQuery(progressionQuery, userId)
  const counts = useJoutioQuery(followCountsQuery, userId)
  const status = useJoutioQuery(playerStatusQuery, userId)
  const presence = useJoutioQuery(presenceQuery, userId)
  const relation = useJoutioQuery(relationQuery, relationKey(viewerId, userId))
  const parts = [profile, progression, counts, status] as const
  const own = userId !== undefined && userId === viewerId
  const data = useMemo(
    () =>
      profile.data && progression.data && counts.data && status.data && (own || relation.data !== undefined)
        ? composePlayer(
            {
              profile: profile.data,
              progression: progression.data,
              counts: counts.data,
              status: status.data,
              presence: presence.data,
              relation: relation.data,
            },
            viewerId,
            clock(),
          )
        : undefined,
    [profile.data, progression.data, counts.data, status.data, presence.data, relation.data, own, viewerId, clock],
  )
  return {
    data,
    isPending: data === undefined && !parts.some((part) => part.isError),
    isError: parts.some((part) => part.isError) || profile.data === null,
    isFetching: parts.some((part) => part.isFetching),
    isRefetching: parts.some((part) => part.isRefetching),
    refetch: () => Promise.all([...parts, presence, relation].map((part) => part.refetch())),
  }
}

/** Les sujets de ces ids, par id. */
function useTopicsById(topicIds: readonly string[]) {
  const ids = useMemo(() => [...new Set(topicIds)], [topicIds])
  const items = useJoutioQueries(topicQuery, ids)
  return useMemo(() => new Map(items.map((item) => [item.key, item.data])), [items])
}

/** Série et jours joués. */
export function useActivity(userId: string | undefined) {
  const { http } = useJoutio()
  return useQuery(profileQueries.activity(http, userId))
}

/** Collection de badges par famille. */
export function useBadges(userId: string | undefined) {
  const { http } = useJoutio()
  return useQuery(profileQueries.badges(http, userId))
}

/** Sujets joués par un joueur, chacun composé avec sa ressource `topic` (les sujets supprimés sont ignorés). */
export function usePlayedTopics(userId: string | undefined) {
  const { http } = useJoutio()
  const query = useQuery(profileQueries.topics(http, userId))
  const topicIds = useMemo(() => query.data?.map((entry) => entry.topicId) ?? [], [query.data])
  const topics = useTopicsById(topicIds)
  const data = useMemo<TopicStatView[] | undefined>(
    () =>
      query.data?.flatMap((entry) => {
        const topic = topics.get(entry.topicId)
        return topic === null ? [] : [{ ...topicRefOf(entry.topicId, topic), games: entry.games, xp: entry.xp }]
      }),
    [query.data, topics],
  )
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  }
}

/** Titres débloqués et titre porté, chacun composé avec sa ressource `topic`. */
export function useTitles(userId: string | undefined) {
  const { http } = useJoutio()
  const query = useQuery(profileQueries.titles(http, userId))
  const topicIds = useMemo(() => query.data?.titles.map((title) => title.topicId) ?? [], [query.data])
  const topics = useTopicsById(topicIds)
  const data = useMemo<TitlesView | undefined>(
    () =>
      query.data && {
        equippedKey: query.data.equippedKey,
        titles: query.data.titles.map((title) => ({
          ...title,
          topic: topicRefOf(title.topicId, topics.get(title.topicId)),
        })),
      },
    [query.data, topics],
  )
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  }
}

/** Bilan des duels communs contre `against`. */
export function useHeadToHead(userId: string | undefined, against: string) {
  const { http } = useJoutio()
  return useQuery(profileQueries.headToHead(http, userId, against))
}

/**
 * Historique des parties d'un joueur, filtré et paginé ; chaque partie est composée avec son sujet et son adversaire
 * (`topic`, `profile`, `player-status`), tenus par leurs événements.
 */
export function useHistory(userId: string | undefined, filters: HistoryFilters) {
  const { http, clock } = useJoutio()
  const query = useInfiniteQuery(profileQueries.history(http, userId, filters))
  const games = useMemo(() => query.data?.pages.flatMap((page) => page.content) ?? [], [query.data])
  const topics = useTopicsById(useMemo(() => games.map((game) => game.topicId), [games]))
  const opponentIds = useMemo(
    () => [
      ...new Set(games.flatMap((game) => (game.opponentId && game.opponentType !== 'BOT' ? [game.opponentId] : []))),
    ],
    [games],
  )
  const profiles = useJoutioQueries(profileQuery, opponentIds)
  const statuses = useJoutioQueries(playerStatusQuery, opponentIds)
  const data = useMemo(() => {
    if (!query.data) return undefined
    const profileById = new Map(profiles.map((item) => [item.key, item.data]))
    const statusById = new Map(statuses.map((item) => [item.key, item.data]))
    const now = clock()
    return {
      ...query.data,
      pages: query.data.pages.map((page) => ({
        ...page,
        content: page.content.map((game): GameHistoryItemView => {
          const profile = game.opponentId ? profileById.get(game.opponentId) : undefined
          const status = game.opponentId ? statusById.get(game.opponentId) : undefined
          return {
            gameId: game.gameId,
            topic: topicRefOf(game.topicId, topics.get(game.topicId)),
            opponent: profile
              ? {
                  userId: profile.userId,
                  pseudonym: profile.pseudonym,
                  avatarOptions: profile.avatarOptions,
                  suspended: status ? isSuspendedAt(status, now) : false,
                  premium: status ? isPremiumAt(status, now) : false,
                }
              : null,
            opponentType: game.opponentType,
            outcome: game.outcome,
            myScore: game.myScore,
            opponentScore: game.opponentScore,
            xp: game.xp,
            playedAt: game.playedAt,
          }
        }),
      })),
    }
  }, [query.data, topics, profiles, statuses, clock])
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  }
}
