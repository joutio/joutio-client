import { catalogCommand, catalogQuery } from '../../../core/catalog/catalog.js'
import { topicKeys } from './keys.js'

/** Les deux parties d'une clé `a:b`. */
const pair = (key: string) => {
  const [first = '', second = ''] = key.split(':')
  return [first, second] as const
}

/**
 * Le sujet (`topic`, theme) : détails, statut, fermeture et équipe. Un changement fait relire les « Mes sujets » en
 * cache (son équipe a pu changer, ou il a été supprimé).
 */
export const topicQuery = catalogQuery('topic', {
  invalidates: () => [{ queryKey: topicKeys.mines() }],
})

/** La popularité d'un sujet (`topic-popularity`) : abonnés, parties, questions approuvées. */
export const topicPopularityQuery = catalogQuery('topic-popularity')

/**
 * Le suivi d'un sujet par un joueur (`topic-follow`), clé `joueur:sujet` (`topicFollowKey`) : un changement fait relire
 * ses sujets suivis et les pages du catalogue filtrées sur le suivi.
 */
export const topicFollowQuery = catalogQuery('topic-follow', {
  invalidates: (key) => [
    { queryKey: topicKeys.followed(pair(key)[0]) },
    {
      queryKey: topicKeys.lists(),
      predicate: (query) => {
        const filters = topicKeys.listFilters(query.queryKey)
        return Boolean(filters.followed || filters.hideFollowed)
      },
    },
  ],
})

/**
 * La progression d'un joueur dans un sujet (`topic-progress`, progression), clé `joueur:sujet` : XP et parties. Un
 * changement fait relire les lectures calculées du sujet (rang, complétion, classements).
 */
export const topicProgressQuery = catalogQuery('topic-progress', {
  invalidates: (key) => [{ queryKey: topicKeys.detail(pair(key)[1]) }],
})

export const topicProgressKey = (userId: string, topicId: string) => `${userId}:${topicId}`

export const followTopicCommand = catalogCommand('follow-topic')
export const unfollowTopicCommand = catalogCommand('unfollow-topic')
