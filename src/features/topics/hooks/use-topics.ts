import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { isPremiumAt, isSuspendedAt } from '../../profile/domain/player-resources.js'
import { userStatusQuery, profileQuery, duelProgressQuery } from '../../profile/query/catalog.js'
import { masteryOf } from '../domain/mastery.js'
import { cardOf, overlayCard } from '../domain/topic-card.js'
import { topicPermissions } from '../domain/topic-permissions.js'
import { filterMyTopics, myTopicsFacets } from '../domain/my-topics.js'
import type {
  CatalogueFilters,
  LeaderboardEntryResponse,
  LeaderboardEntryView,
  RankingFilters,
  TopicBoardResponse,
  TopicCardView,
  TopicLeaderboardView,
  TopicOverviewView,
  TopicScope,
} from '../types.js'
import { roleIn, topicFollowKey, type TopicResponse } from '../domain/topic-resource.js'
import {
  topicFollowQuery,
  topicPopularityQuery,
  topicProgressKey,
  topicProgressQuery,
  topicQuery,
} from '../query/catalog.js'
import { topicQueries } from '../query/queries.js'

/** Un sujet (`topic`) : détails, statut, fermeture et équipe, tenus par ses événements. */
export function useTopic(topicId: string | null | undefined) {
  return useJoutioQuery(topicQuery, topicId)
}

/** La popularité d'un sujet (`topic-popularity`) : abonnés, parties, questions approuvées. */
export function useTopicPopularity(topicId: string | null | undefined) {
  return useJoutioQuery(topicPopularityQuery, topicId)
}

/**
 * Les suivis en cours du joueur : la liste lue à l'ouverture (`GET /api/topics/followed`), puis chaque suivi tenu par
 * `topic-follow`. `data` : les ids des sujets suivis, les plus récents d'abord ; `undefined` tant que la liste n'est
 * pas lue.
 */
export function useFollowedTopics(userId: string | undefined) {
  const { http } = useJoutio()
  const list = useQuery(topicQueries.followed(http, userId))
  const snapshots = list.data
  const keys = useMemo(() => snapshots?.map((follow) => follow.followId) ?? [], [snapshots])
  const initial = (key: string) => {
    const follow = snapshots?.find((entry) => entry.followId === key)
    return follow && { query: topicFollowQuery.name, key, version: follow.version, payload: follow }
  }
  const items = useJoutioQueries(topicFollowQuery, keys, { initial })
  const data = useMemo(() => {
    if (snapshots === undefined) return undefined
    const byKey = new Map(items.map((item) => [item.key, item.data]))
    return snapshots.flatMap((snapshot) => {
      const follow = byKey.get(snapshot.followId) ?? snapshot
      return follow.followed ? [follow.topicId] : []
    })
  }, [snapshots, items])
  return { data, isPending: list.isPending, isError: list.isError, isFetching: list.isFetching, refetch: list.refetch }
}

/** Les sujets suivis du joueur, en ensemble d'ids ; `undefined` tant qu'ils ne sont pas lus. */
export function useFollowedTopicIds(userId: string | undefined) {
  const followed = useFollowedTopics(userId)
  return useMemo(() => (followed.data ? new Set(followed.data) : undefined), [followed.data])
}

/** Parmi ces sujets, ceux que le joueur suit (`topic-follow` de chacun) ; `undefined` sans joueur. */
export function useFollowsAmong(topicIds: readonly string[], userId: string | undefined) {
  const keys = useMemo(
    () => (userId ? topicIds.map((topicId) => topicFollowKey(userId, topicId)) : []),
    [topicIds, userId],
  )
  const follows = useJoutioQueries(topicFollowQuery, keys)
  return useMemo(
    () => (userId ? new Set(follows.flatMap((item) => (item.data?.followed ? [item.data.topicId] : []))) : undefined),
    [follows, userId],
  )
}

/** Ces cartes telles qu'affichées : suivi du lecteur, contenu et compteurs tenus par `topic` et `topic-popularity`. */
export function useLiveCards(cards: readonly TopicCardView[], userId: string | undefined) {
  const ids = useMemo(() => [...new Set(cards.map((card) => card.topicId))], [cards])
  const followed = useFollowsAmong(ids, userId)
  const topics = useJoutioQueries(topicQuery, ids)
  const popularities = useJoutioQueries(topicPopularityQuery, ids)
  return useMemo(() => {
    const topicById = new Map(topics.map((item) => [item.key, item.data]))
    const popularityById = new Map(popularities.map((item) => [item.key, item.data]))
    return (card: TopicCardView) =>
      overlayCard(card, followed, topicById.get(card.topicId), popularityById.get(card.topicId))
  }, [topics, popularities, followed])
}

/** Ces sujets en cartes, composées de leurs ressources ; un sujet pas encore lu n'y est pas. */
export function useTopicCards(topicIds: readonly string[], userId: string | undefined) {
  const followed = useFollowsAmong(topicIds, userId)
  const topics = useJoutioQueries(topicQuery, topicIds)
  const popularities = useJoutioQueries(topicPopularityQuery, topicIds)
  const data = useMemo(() => {
    const popularityById = new Map(popularities.map((item) => [item.key, item.data]))
    return topics.flatMap((item) => (item.data ? [cardOf(item.data, popularityById.get(item.key), followed)] : []))
  }, [topics, popularities, followed])
  return { data, isPending: topics.some((item) => item.data === undefined) }
}

/**
 * Les sujets dont le joueur est membre, brouillons compris : la liste lue à l'ouverture (`GET /api/topics/mine`), puis
 * chaque sujet tenu par `topic` ; un sujet supprimé, ou dont le joueur a quitté l'équipe, en sort. `data` :
 * `undefined` tant que la liste n'est pas lue.
 */
export function useMyTopics(userId: string | undefined) {
  const { http } = useJoutio()
  const list = useQuery(topicQueries.mine(http, userId))
  const snapshots = list.data
  const ids = useMemo(() => snapshots?.map((topic) => topic.topicId) ?? [], [snapshots])
  const initial = (topicId: string) => {
    const topic = snapshots?.find((entry) => entry.topicId === topicId)
    return topic && { query: topicQuery.name, key: topicId, version: topic.version, payload: topic }
  }
  const items = useJoutioQueries(topicQuery, ids, { initial })
  const data = useMemo<TopicResponse[] | undefined>(() => {
    if (snapshots === undefined) return undefined
    const byId = new Map(items.map((item) => [item.key, item.data]))
    return snapshots.flatMap((snapshot) => {
      const topic = byId.has(snapshot.topicId) ? byId.get(snapshot.topicId) : snapshot
      return topic && roleIn(topic, userId) ? [topic === undefined ? snapshot : topic] : []
    })
  }, [snapshots, items, userId])
  return {
    data,
    isPending: list.isPending,
    isError: list.isError,
    isFetching: list.isFetching,
    isRefetching: list.isRefetching,
    refetch: list.refetch,
  }
}

/** Droits du joueur sur un sujet, d'après son équipe (`topic`) et son Premium (`user-status`). */
export function useTopicPermissions(topicId: string | undefined, userId: string | undefined) {
  const { clock } = useJoutio()
  const topic = useJoutioQuery(topicQuery, topicId)
  const status = useJoutioQuery(userStatusQuery, userId)
  const data = useMemo(() => {
    if (!topic.data || status.data === undefined || !userId) return undefined
    return topicPermissions(roleIn(topic.data, userId), status.data ? isPremiumAt(status.data, clock()) : false)
  }, [topic.data, status.data, userId, clock])
  return {
    data,
    isPending: data === undefined && !topic.isError && !status.isError,
    isError: topic.isError || status.isError,
  }
}

/** Classement montré sur la fiche d'un sujet : depuis toujours, monde entier, les dix premiers. */
export const TOPIC_BOARD = { period: 'ALL_TIME', scope: 'WORLD', size: 10 } as const

/**
 * En-tête et progression de la Fiche sujet, composés des ressources `topic` (équipe comprise), `topic-popularity` et
 * `topic-follow`, et des lectures du joueur `userId` (rang, progression, complétion).
 */
export function useTopicOverview(topicId: string | undefined, userId: string | undefined) {
  const { http } = useJoutio()
  const topic = useTopic(topicId)
  const popularity = useTopicPopularity(topicId)
  const followed = useFollowsAmong(
    useMemo(() => (topicId ? [topicId] : []), [topicId]),
    userId,
  )
  const permissions = useTopicPermissions(topicId, userId)
  const rank = useQuery(topicQueries.rank(http, topicId))
  const progress = useJoutioQuery(topicProgressQuery, userId && topicId ? topicProgressKey(userId, topicId) : undefined)
  const completion = useQuery(topicQueries.completion(http, topicId))
  const reads = [rank, progress, completion] as const
  const data = useMemo<TopicOverviewView | undefined>(() => {
    const playedRead = !userId || progress.data !== undefined
    if (!topic.data || !playedRead || completion.data === undefined || !permissions.data) return undefined
    const played = progress.data ?? { xp: 0, games: 0 }
    const card = cardOf(topic.data, popularity.data, followed)
    const xp = played.xp
    const mastery = masteryOf(xp)
    const total = card.questionsCount
    const completed = Math.min(completion.data, total)
    return {
      topic: card,
      titles: topic.data.titles,
      myRank: rank.data ?? null,
      myProgress: {
        xp,
        games: played.games,
        tier: mastery.tier,
        tierProgressPercent: mastery.progressPercent,
        tierRemainingXp: mastery.remainingXp,
        nextTier: mastery.nextTier,
        completedQuestions: completed,
        totalQuestions: total,
        completionPercent: total > 0 ? Math.round((completed * 100) / total) : 0,
      },
      permissions: permissions.data,
      canManage: permissions.data.canManage,
    }
  }, [topic.data, popularity.data, followed, rank.data, progress.data, completion.data, permissions.data, userId])
  const isError = topic.isError || permissions.isError || reads.some((part) => part.isError)
  return {
    data,
    isPending: data === undefined && !isError,
    isError,
    isFetching: topic.isFetching || reads.some((part) => part.isFetching),
    isRefetching: reads.some((part) => part.isRefetching),
    refetch: () => Promise.all([topic.refetch(), ...reads.map((part) => part.refetch())]),
  }
}

/** Entrées d'un classement composées : identité tenue par `profile`, Elo par `duel-progress`, badges par `user-status`. */
function useLiveEntries(entries: readonly LeaderboardEntryResponse[]) {
  const { clock } = useJoutio()
  const ids = useMemo(() => [...new Set(entries.map((entry) => entry.userId))], [entries])
  const profiles = useJoutioQueries(profileQuery, ids)
  const progressions = useJoutioQueries(duelProgressQuery, ids)
  const statuses = useJoutioQueries(userStatusQuery, ids)
  return useMemo(() => {
    const profileById = new Map(profiles.map((item) => [item.key, item.data]))
    const ratingById = new Map(progressions.map((item) => [item.key, item.data?.rating]))
    const statusById = new Map(statuses.map((item) => [item.key, item.data]))
    const now = clock()
    return (entry: LeaderboardEntryResponse, rank: number): LeaderboardEntryView => {
      const profile = profileById.get(entry.userId)
      const status = statusById.get(entry.userId)
      return {
        rank,
        userId: entry.userId,
        pseudonym: profile?.pseudonym ?? '',
        avatarOptions: profile?.avatarOptions ?? null,
        country: profile ? profile.country : entry.country,
        rating: ratingById.get(entry.userId) ?? 200,
        totalXp: entry.totalXp,
        monthlyXp: entry.monthlyXp,
        suspended: status ? isSuspendedAt(status, now) : false,
        premium: status ? isPremiumAt(status, now) : false,
      }
    }
  }, [profiles, progressions, statuses, clock])
}

/** Une page brute du classement en vue composée (rangs depuis la position dans la page). */
const boardView = (
  board: TopicBoardResponse,
  entry: (entry: LeaderboardEntryResponse, rank: number) => LeaderboardEntryView,
): TopicLeaderboardView => ({
  entries: {
    content: board.page.entries.map((item, index) => entry(item, board.page.page * board.page.size + index + 1)),
    page: board.page.page,
    size: board.page.size,
    totalElements: board.page.totalElements,
    totalPages: board.page.totalPages,
    first: board.page.page === 0,
    last: board.page.page + 1 >= board.page.totalPages,
  },
  me: board.me ? entry(board.me.entry, board.me.rank) : null,
})

const boardEntries = (board: TopicBoardResponse | undefined) =>
  board ? [...board.page.entries, ...(board.me ? [board.me.entry] : [])] : []

/** Classement de la Fiche sujet (depuis toujours, monde, dix premiers). */
export function useTopicLeaderboard(topicId: string | undefined) {
  const { http } = useJoutio()
  const query = useQuery(topicQueries.leaderboard(http, topicId))
  const entry = useLiveEntries(useMemo(() => boardEntries(query.data), [query.data]))
  const data = useMemo(() => query.data && boardView(query.data, entry), [query.data, entry])
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  }
}

/** Mes sujets publiés dont je suis le créateur, en cartes ; `undefined` tant que la liste n'est pas lue. */
export function useMyPublishedTopics(userId: string | undefined) {
  const memberships = useMyTopics(userId)
  const ids = useMemo(
    () => memberships.data?.filter((topic) => roleIn(topic, userId) === 'CREATOR').map((topic) => topic.topicId) ?? [],
    [memberships.data, userId],
  )
  const cards = useTopicCards(ids, userId)
  const data = useMemo(
    () => (memberships.data ? cards.data.filter((card) => card.status === 'PUBLISHED') : undefined),
    [memberships.data, cards.data],
  )
  return { data, memberships }
}

/**
 * Catalogue des sujets, paginé et filtré ; cartes composées avec le suivi de `userId` et leurs ressources. « Mes
 * sujets » (`mine`) se compose de la liste de mes sujets (`useMyTopics`), en une seule page.
 */
export function useCatalogue(filters: CatalogueFilters, userId: string | undefined) {
  const { http } = useJoutio()
  const mine = useMyPublishedTopics(filters.mine ? userId : undefined)
  const query = useInfiniteQuery({ ...topicQueries.catalogue(http, filters), enabled: !filters.mine })
  const minePage = useMemo(
    () =>
      mine.data && {
        pages: [{ topics: filterMyTopics(mine.data, filters), last: true, page: 0 }],
        pageParams: [0],
      },
    [mine.data, filters],
  )
  // Tous les hooks avant le choix « Mes sujets » : leur ordre ne change jamais d'un rendu à l'autre.
  const cards = useMemo(() => query.data?.pages.flatMap((page) => page.topics) ?? [], [query.data])
  const live = useLiveCards(cards, userId)
  const data = useMemo(
    () =>
      query.data && {
        ...query.data,
        pages: query.data.pages.map((page) => ({
          ...page,
          // Un sujet repassé en brouillon (ressource `topic`) quitte le catalogue sans relecture.
          topics: page.topics
            .map(live)
            .filter((topic) => topic.status === 'PUBLISHED' && (!filters.hideFollowed || !topic.followed)),
        })),
      },
    [query.data, live, filters.hideFollowed],
  )
  if (filters.mine) {
    return {
      data: minePage,
      isPending: mine.memberships.isPending,
      isError: mine.memberships.isError,
      isFetching: mine.memberships.isFetching,
      isRefetching: mine.memberships.isRefetching,
      isFetchingNextPage: false,
      isFetchNextPageError: false,
      isPlaceholderData: false,
      isSuccess: minePage !== undefined,
      hasNextPage: false,
      fetchNextPage: query.fetchNextPage,
      refetch: mine.memberships.refetch,
    }
  }
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    isPlaceholderData: query.isPlaceholderData,
    isSuccess: query.isSuccess,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  }
}

/** Facettes de recherche du catalogue ; celles de « Mes sujets » sont comptées sur mes sujets publiés. */
export function useFacets(term: string, scope: TopicScope = 'ALL', userId?: string) {
  const { http } = useJoutio()
  const mine = useMyPublishedTopics(scope === 'MINE' ? userId : undefined)
  const facets = useQuery({ ...topicQueries.facets(http, term, scope), enabled: scope !== 'MINE' })
  const mineData = useMemo(() => mine.data && myTopicsFacets(mine.data, term), [mine.data, term])
  return scope === 'MINE'
    ? {
        data: mineData,
        isPending: mineData === undefined,
        isError: mine.memberships.isError,
        refetch: mine.memberships.refetch,
      }
    : { data: facets.data, isPending: facets.isPending, isError: facets.isError, refetch: facets.refetch }
}

/** Classement complet d'un sujet, paginé ; entrées composées comme `useTopicLeaderboard`. */
export function useTopicBoard(topicId: string | undefined, filters: RankingFilters) {
  const { http } = useJoutio()
  const query = useInfiniteQuery(topicQueries.board(http, topicId, filters))
  const raw = useMemo(() => query.data?.pages.flatMap(boardEntries) ?? [], [query.data])
  const entry = useLiveEntries(raw)
  const data = useMemo(
    () => query.data && { ...query.data, pages: query.data.pages.map((page) => boardView(page, entry)) },
    [query.data, entry],
  )
  return {
    data,
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    isPlaceholderData: query.isPlaceholderData,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  }
}
