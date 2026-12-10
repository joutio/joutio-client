import { useFollowedValues } from '../../../core/catalog/use-followed-values.js'
import { statusOf } from '../../../core/query/status.js'
import { queryOptions, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import type { HttpClient } from '../../../core/http.js'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { readCatalog } from '../../../core/catalog/read-catalog.js'
import { duelProgressQuery, userStatusQuery, profileQuery } from '../../profile/query/catalog.js'
import { topicProgressKey, topicProgressQuery, topicQuery } from '../../topics/query/catalog.js'
import { Game } from '../domain/game.js'
import { composeActiveGame, composeGameResult, gameRewardKey, humanOpponentOf } from '../domain/game-resources.js'
import type { GameResponse } from '../domain/game-response.js'
import { gameResultOf } from '../domain/game-result.js'
import { gameQuery, gameRewardQuery } from '../query/catalog.js'
import { gameKeys } from '../query/keys.js'
import { getServerTime } from '../services/game-query.service.js'
import type { ActiveGameView, GameResultView } from '../types.js'

const gameQueries = {
  serverTime: (http: HttpClient) =>
    queryOptions({ queryKey: gameKeys.serverTime(), queryFn: ({ signal }) => getServerTime(http, signal) }),
  /** Parties en cours du joueur connecté, lues à l'ouverture ; chacune est ensuite suivie par `game`. */
  active: (http: HttpClient, userId: string | undefined) =>
    queryOptions({
      queryKey: gameKeys.active(userId),
      queryFn: userId ? ({ signal }) => readCatalog(http, 'active-games', {}, signal) : skipToken,
      ...READ_ON_OPEN,
    }),
}

/**
 * Une partie (`game`) : la partie servie, tenue à jour, vue par l'arène. `null` tant que game ne la
 * connaît pas : sa création la fait lire.
 */
export function useGame(gameId: string | undefined) {
  const query = useJoutioQuery(gameQuery, gameId)
  const data = useMemo(() => (query.data ? Game.of(query.data) : query.data), [query.data])
  return { data, isPending: query.isPending, isError: query.isError, refetch: query.refetch }
}

const gameKeyOf = (game: GameResponse) => game.gameId

/**
 * Parties en cours du joueur (bannière « Rejoindre ») : la liste lue à l'ouverture, puis chaque partie suivie par
 * `game` ; une partie terminée en sort sans relecture. Composée avec chaque sujet et chaque adversaire.
 */
export function useActiveGames(userId: string | undefined) {
  const { http, clock } = useJoutio()
  const list = useQuery(gameQueries.active(http, userId))
  const followed = useFollowedValues(gameQuery, list.data, gameKeyOf)
  const games = useMemo(() => followed?.flatMap((game) => (game?.status === 'IN_PROGRESS' ? [game] : [])), [followed])
  const topicIds = useMemo(() => games?.map((game) => game.topicId) ?? [], [games])
  const opponentIds = useMemo(
    () => (userId ? (games?.flatMap((game) => humanOpponentOf(game, userId) ?? []) ?? []) : []),
    [games, userId],
  )
  const topics = useJoutioQueries(topicQuery, topicIds)
  const profiles = useJoutioQueries(profileQuery, opponentIds)
  const statuses = useJoutioQueries(userStatusQuery, opponentIds)
  const data = useMemo<ActiveGameView[] | undefined>(() => {
    if (!games || !userId) return undefined
    const now = clock()
    const byKey = <T>(entries: readonly { key: string; data: T }[]) =>
      new Map(entries.map((entry) => [entry.key, entry.data]))
    const topicById = byKey(topics)
    const profileById = byKey(profiles)
    const statusById = byKey(statuses)
    return games.map((game: GameResponse) => {
      const opponentId = humanOpponentOf(game, userId)
      return composeActiveGame(
        game,
        topicById.get(game.topicId),
        opponentId ? profileById.get(opponentId) : undefined,
        opponentId ? statusById.get(opponentId) : undefined,
        now,
      )
    })
  }, [games, userId, topics, profiles, statuses, clock])
  return { data, ...statusOf(list) }
}

/**
 * Résultat d'un duel vu par `userId`, l'un de ses joueurs, revue des manches comprise : la partie (`game`), composée
 * avec les récompenses des deux joueurs (`game-reward`, poussées jusqu'à être complètes), l'Elo (`duel-progress`) et l'XP
 * du sujet (`topic-progress`) du joueur, le sujet et l'adversaire. Aucune relecture.
 */
export function useGameResult(gameId: string | undefined, userId: string | undefined) {
  const { clock } = useJoutio()
  const query = useJoutioQuery(gameQuery, gameId)
  const result = useMemo(
    () => (query.data && userId ? gameResultOf(query.data, userId) : undefined),
    [query.data, userId],
  )
  const reward = useJoutioQuery(gameRewardQuery, result ? gameRewardKey(result.playerId, result.gameId) : undefined)
  const topic = useJoutioQuery(topicQuery, result?.topicId)
  const duel = useJoutioQuery(duelProgressQuery, result?.playerId)
  const topicProgress = useJoutioQuery(
    topicProgressQuery,
    result ? topicProgressKey(result.playerId, result.topicId) : undefined,
  )
  const opponentId = result && !result.botGame ? (result.opponentId ?? undefined) : undefined
  const opponent = useJoutioQuery(profileQuery, opponentId)
  const opponentStatus = useJoutioQuery(userStatusQuery, opponentId)
  const opponentReward = useJoutioQuery(
    gameRewardQuery,
    opponentId && result ? gameRewardKey(opponentId, result.gameId) : undefined,
  )
  const data = useMemo<GameResultView | undefined>(
    () =>
      result
        ? composeGameResult(
            result,
            {
              reward: reward.data,
              opponentReward: opponentReward.data,
              duel: duel.data,
              topicProgress: topicProgress.data,
              topic: topic.data,
              opponent: opponent.data,
              opponentStatus: opponentStatus.data,
            },
            clock(),
          )
        : undefined,
    [
      result,
      reward.data,
      opponentReward.data,
      duel.data,
      topicProgress.data,
      topic.data,
      opponent.data,
      opponentStatus.data,
      clock,
    ],
  )
  return {
    data,
    isPending: query.isPending,
    isError: query.isError || query.data === null,
    error: query.error,
    isFetching: query.isFetching || reward.isFetching,
    isRefetching: query.isRefetching || reward.isRefetching,
    refetch: () => Promise.all([query.refetch(), reward.refetch()]),
  }
}
