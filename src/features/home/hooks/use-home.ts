import { queryOptions, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { profileSettingsQuery } from '../../me/query/catalog.js'
import { useLiveCards, useTopicCards } from '../../topics/hooks/use-topics.js'
import { followedTopicsQuery } from '../../topics/query/catalog.js'
import type { TopicCardView, TopicSort } from '../../topics/types.js'
import { HOME_RAIL_SIZE, pickForYou } from '../domain/for-you.js'
import { getRecommendedTopics, getTopicRail } from '../services/home-query.service.js'
import { homeKeys } from '../query/keys.js'
import type { HomeView } from '../types.js'

export const homeQueries = {
  rail: (http: HttpClient, sort: TopicSort) =>
    queryOptions({
      queryKey: homeKeys.rail(sort),
      ...READ_ON_OPEN,
      queryFn: ({ signal }) => getTopicRail(http, sort, signal),
    }),
  /** « Pour toi » : attend les intérêts et les suivis ; aucun intérêt, aucune requête. */
  recommended: (http: HttpClient, interests: readonly string[] | undefined, exclude: readonly string[] | undefined) =>
    // Les suivis exclus ne sont pas dans la clé : suivre un sujet ne relit pas le rail, `useHome` en retire la carte.
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryOptions({
      queryKey: homeKeys.recommended(interests ?? []),
      ...READ_ON_OPEN,
      queryFn:
        interests && interests.length > 0 && exclude
          ? ({ signal }) => getRecommendedTopics(http, interests, exclude, HOME_RAIL_SIZE, signal)
          : skipToken,
    }),
}

const EMPTY: readonly string[] = []

/**
 * Les rails de l'Accueil, composés ici : « En ce moment » et Nouveautés sont des pages du catalogue relues à
 * l'ouverture ; les sujets suivis viennent de `followed-topics` ; « Pour toi » est demandé avec les intérêts
 * (`profile-settings`) et les suivis à exclure. Chaque carte est tenue par ses ressources `topic` et `topic-stats` :
 * un sujet repassé en brouillon quitte les rails sans relecture. « Pour toi » est un bonus : son échec laisse le rail
 * vide sans faire échouer l'Accueil.
 */
export function useHome(userId: string | undefined) {
  const { http } = useJoutio()
  const settings = useJoutioQuery(profileSettingsQuery, userId)
  const followed = useJoutioQuery(followedTopicsQuery, userId)
  const followedIds = followed.data?.topicIds
  const interests = settings.data?.interests
  const trending = useQuery(homeQueries.rail(http, 'TRENDING'))
  const fresh = useQuery(homeQueries.rail(http, 'RECENT'))
  const recommended = useQuery(homeQueries.recommended(http, interests, followedIds))
  const recentFollowed = useMemo(() => (followedIds ?? EMPTY).slice(0, HOME_RAIL_SIZE), [followedIds])
  const followedCards = useTopicCards(recentFollowed, userId)

  const railCards = useMemo(
    () => [...(trending.data ?? []), ...(fresh.data ?? []), ...(recommended.data ?? [])],
    [trending.data, fresh.data, recommended.data],
  )
  const live = useLiveCards(railCards, userId)
  const forYouPending =
    interests === undefined || (interests.length > 0 && recommended.isPending && !recommended.isError)
  const ready = trending.data && fresh.data && followedIds && !followedCards.isPending && !forYouPending

  const data = useMemo<HomeView | undefined>(() => {
    if (!ready) return undefined
    const shown = (cards: readonly TopicCardView[]) => cards.map(live).filter((card) => card.status === 'PUBLISHED')
    return {
      followedTopics: followedCards.data,
      trendingTopics: shown(trending.data ?? []),
      newTopics: shown(fresh.data ?? []),
      recommendedTopics: pickForYou(shown(recommended.data ?? []).filter((card) => !card.followed)),
    }
  }, [ready, live, followedCards.data, trending.data, fresh.data, recommended.data])

  const failed = trending.isError || fresh.isError || followed.isError || settings.isError
  return {
    data,
    isPending: data === undefined && !failed,
    isError: failed,
    isRefetching: trending.isRefetching || fresh.isRefetching || recommended.isRefetching,
    refetch: () => Promise.all([trending.refetch(), fresh.refetch(), recommended.refetch()]),
  }
}
