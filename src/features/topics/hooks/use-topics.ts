import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { isPremiumAt, isSuspendedAt } from '../../profile/domain/player-resources.js'
import { playerStatusQuery, profileQuery, progressionQuery } from '../../profile/query/catalog.js'
import { masteryOf } from '../domain/mastery.js'
import { cardOf, overlayCard } from '../domain/topic-card.js'
import { topicPermissions } from '../domain/topic-permissions.js'
import { topicsByMemberQuery, topicTeamQuery } from '../../authoring/query/catalog.js'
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
import {
  followedTopicsQuery,
  topicProgressKey,
  topicProgressQuery,
  topicQuery,
  topicStatsQuery,
} from '../query/catalog.js'
import { topicQueries } from '../query/queries.js'

/** Un sujet (`topic`) : détails, statut et fermeture, valeur entière poussée à chaque changement. */
export function useTopic(topicId: string | null | undefined) {
  return useJoutioQuery(topicQuery, topicId)
}

/** Les compteurs d'un sujet (`topic-stats`) : abonnés, questions jouables, parties. */
export function useTopicStats(topicId: string | null | undefined) {
  return useJoutioQuery(topicStatsQuery, topicId)
}

/** Les sujets suivis du joueur (`followed-topics`), en ensemble d'ids ; `undefined` tant qu'ils ne sont pas lus. */
export function useFollowedTopicIds(userId: string | undefined) {
  const followed = useJoutioQuery(followedTopicsQuery, userId)
  return useMemo(() => (followed.data ? new Set(followed.data.topicIds) : undefined), [followed.data])
}

/** Ces cartes telles qu'affichées : suivi du lecteur, contenu et compteurs tenus par `topic` et `topic-stats`. */
export function useLiveCards(cards: readonly TopicCardView[], userId: string | undefined) {
  const followed = useFollowedTopicIds(userId)
  const ids = useMemo(() => [...new Set(cards.map((card) => card.topicId))], [cards])
  const topics = useJoutioQueries(topicQuery, ids)
  const stats = useJoutioQueries(topicStatsQuery, ids)
  return useMemo(() => {
    const topicById = new Map(topics.map((item) => [item.key, item.data]))
    const statsById = new Map(stats.map((item) => [item.key, item.data]))
    return (card: TopicCardView) =>
      overlayCard(card, followed, topicById.get(card.topicId), statsById.get(card.topicId))
  }, [topics, stats, followed])
}

/** Ces sujets en cartes, composées de leurs ressources ; un sujet pas encore lu n'y est pas. */
export function useTopicCards(topicIds: readonly string[], userId: string | undefined) {
  const followed = useFollowedTopicIds(userId)
  const topics = useJoutioQueries(topicQuery, topicIds)
  const stats = useJoutioQueries(topicStatsQuery, topicIds)
  const data = useMemo(() => {
    const statsById = new Map(stats.map((item) => [item.key, item.data]))
    return topics.flatMap((item) => (item.data ? [cardOf(item.data, statsById.get(item.key), followed)] : []))
  }, [topics, stats, followed])
  return { data, isPending: topics.some((item) => item.data === undefined) }
}

/** Droits du joueur sur un sujet, d'après l'équipe (`topic-team`) et son Premium (`player-status`). */
export function useTopicPermissions(topicId: string | undefined, userId: string | undefined) {
  const { clock } = useJoutio()
  const team = useJoutioQuery(topicTeamQuery, topicId)
  const status = useJoutioQuery(playerStatusQuery, userId)
  const data = useMemo(() => {
    if (!team.data || status.data === undefined || !userId) return undefined
    const role = team.data.members.find((member) => member.userId === userId)?.role ?? null
    return topicPermissions(role, status.data ? isPremiumAt(status.data, clock()) : false)
  }, [team.data, status.data, userId, clock])
  return {
    data,
    isPending: data === undefined && !team.isError && !status.isError,
    isError: team.isError || status.isError,
  }
}

/** Classement montré sur la fiche d'un sujet : depuis toujours, monde entier, les dix premiers. */
export const TOPIC_BOARD = { period: 'ALL_TIME', scope: 'WORLD', size: 10 } as const

/**
 * En-tête et progression de la Fiche sujet, composés des ressources `topic`, `topic-stats` et `topic-team`, du suivi,
 * et des lectures du joueur `userId` (rang, progression, complétion).
 */
export function useTopicOverview(topicId: string | undefined, userId: string | undefined) {
  const { http } = useJoutio()
  const topic = useTopic(topicId)
  const stats = useTopicStats(topicId)
  const followed = useFollowedTopicIds(userId)
  const permissions = useTopicPermissions(topicId, userId)
  const rank = useQuery(topicQueries.rank(http, topicId))
  const progress = useJoutioQuery(topicProgressQuery, userId && topicId ? topicProgressKey(userId, topicId) : undefined)
  const completion = useQuery(topicQueries.completion(http, topicId))
  const reads = [rank, progress, completion] as const
  const data = useMemo<TopicOverviewView | undefined>(() => {
    const playedRead = !userId || progress.data !== undefined
    if (!topic.data || !playedRead || completion.data === undefined || !permissions.data) return undefined
    const played = progress.data ?? { xp: 0, games: 0 }
    const card = cardOf(topic.data, stats.data, followed)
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
  }, [topic.data, stats.data, followed, rank.data, progress.data, completion.data, permissions.data, userId])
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

/** Entrées d'un classement composées : identité tenue par `profile`, Elo par `progression`, badges par `player-status`. */
function useLiveEntries(entries: readonly LeaderboardEntryResponse[]) {
  const { clock } = useJoutio()
  const ids = useMemo(() => [...new Set(entries.map((entry) => entry.userId))], [entries])
  const profiles = useJoutioQueries(profileQuery, ids)
  const progressions = useJoutioQueries(progressionQuery, ids)
  const statuses = useJoutioQueries(playerStatusQuery, ids)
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
  const memberships = useJoutioQuery(topicsByMemberQuery, userId)
  const ids = useMemo(
    () => memberships.data?.topics.filter((topic) => topic.role === 'CREATOR').map((topic) => topic.topicId) ?? [],
    [memberships.data],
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
 * sujets » (`mine`) se compose de la liste de mes sujets, en une seule page.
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
