import { queryOptions, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import type { HttpClient } from '../../../core/http.js'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { playerStatusQuery, profileQuery } from '../../profile/query/catalog.js'
import { topicQuery } from '../../topics/query/catalog.js'
import { composeActiveGame, composeGameResult, gameRewardKey } from '../domain/game-resources.js'
import { activeGamesQuery, gameRewardQuery } from '../query/catalog.js'
import { gameKeys } from '../query/keys.js'
import { getGameResult, getServerTime } from '../services/game-query.service.js'
import type { ActiveGameView, GameResultView } from '../types.js'

export const gameQueries = {
  serverTime: (http: HttpClient) =>
    queryOptions({ queryKey: gameKeys.serverTime(), queryFn: ({ signal }) => getServerTime(http, signal) }),
  /** Résultat figé d'un duel, lu une fois : il ne change plus après la partie. */
  result: (http: HttpClient, gameId: string | undefined) =>
    queryOptions({
      queryKey: gameKeys.result(gameId),
      queryFn: gameId ? ({ signal }) => getGameResult(http, gameId, signal) : skipToken,
    }),
}

/** Horloge du serveur. */
export function useServerTime() {
  const { http } = useJoutio()
  return useQuery(gameQueries.serverTime(http))
}

/**
 * Parties en cours du joueur (bannière « Rejoindre ») : la liste `active-games`, tenue par ses entrées et sorties,
 * composée avec chaque sujet et chaque adversaire. Une partie terminée en sort sans relecture.
 */
export function useActiveGames(userId: string | undefined) {
  const { clock } = useJoutio()
  const list = useJoutioQuery(activeGamesQuery, userId)
  const games = list.data?.games
  const topicIds = useMemo(() => games?.map((game) => game.topicId) ?? [], [games])
  const opponentIds = useMemo(
    () => games?.flatMap((game) => (game.opponentType === 'HUMAN' && game.opponentId ? [game.opponentId] : [])) ?? [],
    [games],
  )
  const topics = useJoutioQueries(topicQuery, topicIds)
  const profiles = useJoutioQueries(profileQuery, opponentIds)
  const statuses = useJoutioQueries(playerStatusQuery, opponentIds)
  const data = useMemo<ActiveGameView[] | undefined>(() => {
    if (!games) return list.data === null ? [] : undefined
    const now = clock()
    const byKey = <T>(items: readonly { key: string; data: T }[]) => new Map(items.map((item) => [item.key, item.data]))
    const topicById = byKey(topics)
    const profileById = byKey(profiles)
    const statusById = byKey(statuses)
    return games.map((game) =>
      composeActiveGame(
        game,
        topicById.get(game.topicId),
        game.opponentId ? profileById.get(game.opponentId) : undefined,
        game.opponentId ? statusById.get(game.opponentId) : undefined,
        now,
      ),
    )
  }, [games, list.data, topics, profiles, statuses, clock])
  return { data, isPending: list.isPending, isError: list.isError }
}

/**
 * Résultat d'un duel vu par le lecteur, revue des manches comprise : la partie figée (lue une fois), composée avec sa
 * récompense (`game-reward`, poussée jusqu'à être complète), le sujet et l'adversaire. Aucune relecture.
 */
export function useGameResult(gameId: string | undefined) {
  const { http, clock } = useJoutio()
  const result = useQuery(gameQueries.result(http, gameId))
  const game = result.data
  const reward = useJoutioQuery(gameRewardQuery, game ? gameRewardKey(game.playerId, game.gameId) : undefined)
  const topic = useJoutioQuery(topicQuery, game?.topicId)
  const opponentId = game && !game.botGame ? (game.opponentId ?? undefined) : undefined
  const opponent = useJoutioQuery(profileQuery, opponentId)
  const opponentStatus = useJoutioQuery(playerStatusQuery, opponentId)
  const data = useMemo<GameResultView | undefined>(
    () =>
      game
        ? composeGameResult(
            game,
            { reward: reward.data, topic: topic.data, opponent: opponent.data, opponentStatus: opponentStatus.data },
            clock(),
          )
        : undefined,
    [game, reward.data, topic.data, opponent.data, opponentStatus.data, clock],
  )
  return {
    data,
    isPending: result.isPending,
    isError: result.isError,
    error: result.error,
    isFetching: result.isFetching || reward.isFetching,
    isRefetching: result.isRefetching || reward.isRefetching,
    refetch: () => Promise.all([result.refetch(), reward.refetch()]),
  }
}
