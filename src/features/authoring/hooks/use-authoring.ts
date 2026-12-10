import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQueries } from '../../../core/catalog/use-joutio-queries.js'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { SearchResponse } from '../../../core/types/common.js'
import { isPremiumAt } from '../../profile/domain/player-resources.js'
import { userStatusQuery, profileQuery } from '../../profile/query/catalog.js'
import { cardOf } from '../../topics/domain/topic-card.js'
import { topicPermissions } from '../../topics/domain/topic-permissions.js'
import { roleIn } from '../../topics/domain/topic-resource.js'
import { useMyPublishedTopics, useMyTopics, useTopicCards, useTopicPermissions } from '../../topics/hooks/use-topics.js'
import { topicPopularityQuery, topicQuery } from '../../topics/query/catalog.js'
import { editorQuestionOf } from '../authoring.js'
import { sameNameTopic } from '../domain/topic-name.js'
import { questionReportThreadKey, reportedQuestionOf } from '../domain/workshop-lists.js'
import { questionReportThreadQuery, topicModerationQuery } from '../query/catalog.js'
import { authoringQueries, SAME_NAME_MIN_LENGTH } from '../query/queries.js'
import type { ReportedQuestion, TeamMember, TopicTodo, TopicWorkshop } from '../types.js'

/** Une liste en page unique, comme celles que servait le BFF. */
const pageOf = <T>(content: T[]): SearchResponse<T> => ({
  content,
  pageNumber: 0,
  pageSize: content.length,
  totalElements: content.length,
  totalPages: 1,
  sorts: [],
  first: true,
  last: true,
  empty: content.length === 0,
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

/** Les sujets dont le joueur est membre, brouillons compris (`GET /api/topics/mine`, puis `topic`). */
export function useTopicMemberships(userId: string | undefined) {
  return useMyTopics(userId)
}

/** Mes sujets : ceux où je contribue (créateur, admin, rédacteur), brouillons et publiés. */
export function useContributedTopics(userId: string | undefined) {
  const memberships = useMyTopics(userId)
  const ids = useMemo(() => memberships.data?.map((topic) => topic.topicId) ?? [], [memberships.data])
  const cards = useTopicCards(ids, userId)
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
 * questions signalées (`topic-moderation`) ; seuls les sujets avec une action en attente.
 */
export function useWorkshopTodo(userId: string | undefined) {
  const { clock } = useJoutio()
  const memberships = useMyTopics(userId)
  const status = useJoutioQuery(userStatusQuery, userId)
  const premium = status.data ? isPremiumAt(status.data, clock()) : false
  const managed = useMemo(
    () =>
      memberships.data
        ?.filter((topic) => topicPermissions(roleIn(topic, userId), premium).canManage)
        .map((topic) => topic.topicId) ?? [],
    [memberships.data, premium, userId],
  )
  const moderations = useJoutioQueries(topicModerationQuery, managed)
  const data = useMemo<TopicTodo[] | undefined>(
    () =>
      memberships.data
        ? moderations.flatMap(({ key, data: moderation }) =>
            moderation && moderation.pendingQuestions + moderation.reportedQuestions > 0
              ? [
                  {
                    topicId: key,
                    pending: moderation.pendingQuestions,
                    reportedQuestions: moderation.reportedQuestions,
                    suspended: moderation.suspendedQuestions,
                  },
                ]
              : [],
          )
        : undefined,
    [memberships.data, moderations],
  )
  return { data, ...statusOf(memberships) }
}

/** Tout l'atelier d'un sujet et mes droits dessus, composés de ses ressources. */
export function useWorkshop(topicId: string | undefined, userId: string | undefined) {
  const topic = useJoutioQuery(topicQuery, topicId)
  const popularity = useJoutioQuery(topicPopularityQuery, topicId)
  const permissions = useTopicPermissions(topicId, userId)
  const data = useMemo<TopicWorkshop | undefined>(
    () =>
      topic.data && permissions.data
        ? {
            topic: cardOf(topic.data, popularity.data, undefined),
            permissions: permissions.data,
            titles: topic.data.titles,
            closedReason: topic.data.closed ? (topic.data.closedReason ?? '') : null,
          }
        : undefined,
    [topic.data, popularity.data, permissions.data],
  )
  const isError = topic.isError || permissions.isError || topic.data === null
  return { ...statusOf(topic), data, isPending: data === undefined && !isError, isError }
}

/** Toutes les questions du sujet que je peux voir ; recherche et filtres se font dans l'app. */
export function useTopicQuestions(topicId: string | undefined) {
  const { http } = useJoutio()
  return useQuery(authoringQueries.questions(http, topicId))
}

/**
 * File des questions signalées d'un sujet (créateur et administrateurs) : la liste lue à l'ouverture, puis chaque fil
 * tenu par `question-report-thread` ; une question sans signalement ouvert sort de la file.
 */
export function useReportQueue(topicId: string | undefined, userId: string | undefined) {
  const { http } = useJoutio()
  const list = useQuery(authoringQueries.reportedQuestions(http, topicId, userId))
  const snapshots = list.data
  const keyOf = (questionId: string) => questionReportThreadKey(userId ?? '', questionId)
  const keys = useMemo(
    () => (userId ? (snapshots?.map((item) => questionReportThreadKey(userId, item.question.questionId)) ?? []) : []),
    [snapshots, userId],
  )
  const initial = (key: string) => {
    const item = snapshots?.find((entry) => keyOf(entry.question.questionId) === key)
    return item && { query: questionReportThreadQuery.name, key, version: item.thread.version, payload: item.thread }
  }
  const threads = useJoutioQueries(questionReportThreadQuery, keys, { initial })
  const data = useMemo<ReportedQuestion[] | undefined>(() => {
    if (snapshots === undefined || !userId) return undefined
    const byKey = new Map(threads.map((item) => [item.key, item.data]))
    return snapshots
      .flatMap((item) => {
        const key = questionReportThreadKey(userId, item.question.questionId)
        const thread = byKey.has(key) ? byKey.get(key) : item.thread
        const reported = reportedQuestionOf(editorQuestionOf(item.question), thread)
        return reported ? [reported] : []
      })
      .sort((a, b) => (b.reports[0]?.createdAt ?? '').localeCompare(a.reports[0]?.createdAt ?? ''))
  }, [snapshots, threads, userId])
  return { data, ...statusOf(list) }
}

/** Équipe d'un sujet : rôles (`topic`), identité (`profile`) et Premium (`user-status`) de chaque membre. */
export function useTeam(topicId: string | undefined) {
  const { clock } = useJoutio()
  const topic = useJoutioQuery(topicQuery, topicId)
  const ids = useMemo(() => Object.keys(topic.data?.team ?? {}), [topic.data])
  const profiles = useJoutioQueries(profileQuery, ids)
  const statuses = useJoutioQueries(userStatusQuery, ids)
  const data = useMemo<TeamMember[] | undefined>(() => {
    if (!topic.data) return undefined
    const profileById = new Map(profiles.map((item) => [item.key, item.data]))
    const statusById = new Map(statuses.map((item) => [item.key, item.data]))
    const now = clock()
    return Object.entries(topic.data.team).map(([userId, role]) => {
      const profile = profileById.get(userId)
      const status = statusById.get(userId)
      return {
        userId,
        pseudonym: profile?.pseudonym ?? '',
        avatarOptions: profile?.avatarOptions ?? null,
        role,
        premium: status ? isPremiumAt(status, now) : false,
      }
    })
  }, [topic.data, profiles, statuses, clock])
  return { data, ...statusOf(topic) }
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
