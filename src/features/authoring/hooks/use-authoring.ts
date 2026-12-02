import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { PageResponse } from '../../../core/types/common.js'
import { isPremiumAt } from '../../profile/domain/player-resources.js'
import { playerStatusQuery, profileQuery } from '../../profile/query/catalog.js'
import { cardOf } from '../../topics/domain/topic-card.js'
import { topicPermissions } from '../../topics/domain/topic-permissions.js'
import { useMyPublishedTopics, useTopicCards, useTopicPermissions } from '../../topics/hooks/use-topics.js'
import { topicQuery, topicStatsQuery } from '../../topics/query/catalog.js'
import { sameNameTopic } from '../domain/topic-name.js'
import { questionReportsKey } from '../domain/workshop-lists.js'
import { questionReportsQuery, topicQueueQuery, topicsByMemberQuery, topicTeamQuery } from '../query/catalog.js'
import { authoringQueries, SAME_NAME_MIN_LENGTH } from '../query/queries.js'
import type { ReportedQuestion, TeamMember, TopicTodo, TopicWorkshop } from '../types.js'

/** Une liste en page unique, comme celles que servait le BFF. */
const pageOf = <T>(content: T[]): PageResponse<T> => ({
  content,
  page: 0,
  size: content.length,
  totalElements: content.length,
  totalPages: 1,
  first: true,
  last: true,
})

/** L'état d'une lecture du catalogue, sous la forme qu'en attendent les apps. */
const statusOf = (query: {
  isPending: boolean
  isError: boolean
  isFetching: boolean
  isRefetching: boolean
  refetch: () => Promise<unknown>
}) => ({
  isPending: query.isPending,
  isError: query.isError,
  isFetching: query.isFetching,
  isRefetching: query.isRefetching,
  refetch: query.refetch,
})

/** Les sujets dont le joueur est membre (`topics-by-member`), brouillons compris, avec son rôle. */
export function useTopicMemberships(userId: string | undefined) {
  return useJoutioQuery(topicsByMemberQuery, userId)
}

/** Les sujets de cette liste en cartes ; un sujet supprimé (ressource absente) n'y est plus. */
function useMembershipCards(userId: string | undefined) {
  const memberships = useTopicMemberships(userId)
  const ids = useMemo(() => memberships.data?.topics.map((topic) => topic.topicId) ?? [], [memberships.data])
  const cards = useTopicCards(ids, userId)
  return { memberships, cards }
}

/** Mes sujets : ceux où je contribue (créateur, admin, rédacteur), brouillons et publiés. */
export function useContributedTopics(userId: string | undefined) {
  const { memberships, cards } = useMembershipCards(userId)
  const data = useMemo(() => (memberships.data ? pageOf(cards.data) : undefined), [memberships.data, cards.data])
  return { data, ...statusOf(memberships) }
}

/** Mes sujets publiés dont je suis le créateur : seuls comptent dans le plafond de sujets publiés. */
export function useCreatedTopics(userId: string | undefined) {
  const { data: cards, memberships } = useMyPublishedTopics(userId)
  const data = useMemo(() => cards && pageOf(cards), [cards])
  return { data, ...statusOf(memberships) }
}

/**
 * File « À traiter » : pour chaque sujet que je gère (créateur, ou admin Premium), les questions à valider et les
 * questions signalées (`topic-queue`) ; seuls les sujets avec une action en attente.
 */
export function useWorkshopTodo(userId: string | undefined) {
  const { clock } = useJoutio()
  const memberships = useTopicMemberships(userId)
  const status = useJoutioQuery(playerStatusQuery, userId)
  const premium = status.data ? isPremiumAt(status.data, clock()) : false
  const managed = useMemo(
    () =>
      memberships.data?.topics
        .filter((topic) => topicPermissions(topic.role, premium).canManage)
        .map((topic) => topic.topicId) ?? [],
    [memberships.data, premium],
  )
  const queues = useJoutioQueries(topicQueueQuery, managed)
  const data = useMemo<TopicTodo[] | undefined>(
    () =>
      memberships.data
        ? queues.flatMap(({ key, data: queue }) =>
            queue && queue.pending + queue.reportedQuestions > 0
              ? [
                  {
                    topicId: key,
                    pending: queue.pending,
                    reportedQuestions: queue.reportedQuestions,
                    suspended: queue.suspended,
                  },
                ]
              : [],
          )
        : undefined,
    [memberships.data, queues],
  )
  return { data, ...statusOf(memberships) }
}

/** Tout l'atelier d'un sujet et mes droits dessus, composés de ses ressources. */
export function useWorkshop(topicId: string | undefined, userId: string | undefined) {
  const topic = useJoutioQuery(topicQuery, topicId)
  const stats = useJoutioQuery(topicStatsQuery, topicId)
  const permissions = useTopicPermissions(topicId, userId)
  const data = useMemo<TopicWorkshop | undefined>(
    () =>
      topic.data && permissions.data
        ? {
            topic: cardOf(topic.data, stats.data, undefined),
            permissions: permissions.data,
            titles: topic.data.titles,
            closedReason: topic.data.closed ? (topic.data.closedReason ?? '') : null,
          }
        : undefined,
    [topic.data, stats.data, permissions.data],
  )
  const isError = topic.isError || permissions.isError || topic.data === null
  return { ...statusOf(topic), data, isPending: data === undefined && !isError, isError }
}

/** Toutes les questions du sujet que je peux voir ; recherche et filtres se font dans l'app. */
export function useTopicQuestions(topicId: string | undefined) {
  const { http } = useJoutio()
  return useQuery(authoringQueries.questions(http, topicId))
}

/** File des questions signalées d'un sujet (créateur et administrateurs), tenue par ses entrées et sorties. */
export function useReportQueue(topicId: string | undefined, userId: string | undefined) {
  const file = useJoutioQuery(questionReportsQuery, topicId && userId ? questionReportsKey(userId, topicId) : undefined)
  const data = useMemo<ReportedQuestion[] | undefined>(() => file.data?.questions, [file.data])
  return { data, ...statusOf(file) }
}

/** Équipe d'un sujet : rôles (`topic-team`), identité (`profile`) et Premium (`player-status`) de chaque membre. */
export function useTeam(topicId: string | undefined) {
  const { clock } = useJoutio()
  const team = useJoutioQuery(topicTeamQuery, topicId)
  const ids = useMemo(() => team.data?.members.map((member) => member.userId) ?? [], [team.data])
  const profiles = useJoutioQueries(profileQuery, ids)
  const statuses = useJoutioQueries(playerStatusQuery, ids)
  const data = useMemo<TeamMember[] | undefined>(() => {
    if (!team.data) return undefined
    const profileById = new Map(profiles.map((item) => [item.key, item.data]))
    const statusById = new Map(statuses.map((item) => [item.key, item.data]))
    const now = clock()
    return team.data.members.map((member) => {
      const profile = profileById.get(member.userId)
      const status = statusById.get(member.userId)
      return {
        userId: member.userId,
        pseudonym: profile?.pseudonym ?? '',
        avatarOptions: profile?.avatarOptions ?? null,
        role: member.role,
        premium: status ? isPremiumAt(status, now) : false,
      }
    })
  }, [team.data, profiles, statuses, clock])
  return { data, ...statusOf(team) }
}

/** Où se trouve un signalement (lien d'une notification) : son sujet et sa question. */
export function useReportDetail(reportId: string | undefined) {
  const { http } = useJoutio()
  return useQuery(authoringQueries.reportDetail(http, reportId))
}

/**
 * Sujet publié qui porte déjà ce nom : avertissement non bloquant de « Nouveau sujet ». `name` arrive temporisé par
 * l'app ; en dessous de 3 caractères, aucune requête.
 */
export function useSameNameTopic(name: string) {
  const { http } = useJoutio()
  const term = name.trim()
  return useQuery({
    ...authoringQueries.named(http, term),
    select: (page) => (term.length >= SAME_NAME_MIN_LENGTH ? sameNameTopic(term, page.content) : undefined),
  })
}
