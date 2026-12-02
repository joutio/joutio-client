import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { optimistic, sendJoutioCommand, sending, useJoutioSend } from '../../../core/catalog/use-joutio-command.js'
import { readQueryValue } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { useCommand } from '../../../core/query/use-command.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { Language } from '../../../core/types/common.js'
import { topicQuery } from '../../topics/query/catalog.js'
import { applyOperations, changeQuestion, removeQuestion } from '../cache/workshop.js'
import type { QuestionOperation } from '../domain/question-draft.js'
import { applyTopicEdit, topicEdit, type TopicEdit } from '../domain/topic-edit.js'
import type { TopicTitles } from '../domain/titles.js'
import { questionReportsKey } from '../domain/workshop-lists.js'
import {
  approveQuestion,
  archiveQuestion,
  createTopicCommand,
  deleteQuestion,
  deleteTopic,
  editTopic,
  publishTopic,
  questionReportsQuery,
  rejectQuestion,
  removeTopicMember,
  reportPlayerCommand,
  reportQuestionCommand,
  resolveQuestionReport,
  restoreQuestion,
  setTopicMember,
  topicsByMemberQuery,
  topicTeamQuery,
  unpublishTopic,
} from '../query/catalog.js'
import { authoringKeys } from '../query/keys.js'
import type { ContentNoticeRequest, QuestionReportReason, TeamMember, UserReportReason } from '../types.js'
import { saveQuestion, submitContentNotice } from '../services/authoring-command.service.js'

/* ───────────── Sujet ───────────── */

/** Crée un brouillon (`create-topic`) : il entre dans Mes sujets par `topics-by-member` ; `id` du résultat. */
export function useCreateTopic() {
  return useJoutioSend(({ name, category }: { name: string; category: TopicEdit['category'] & string }) =>
    sending(createTopicCommand, { names: { fr: name }, category, description: null, imageUrl: null }),
  )
}

/** Une modification du sujet (`edit-topic`), visible partout dès l'envoi par un patch sur sa ressource `topic`. */
function useEditTopic<V>(topicId: string, fields: (value: V) => Omit<TopicEdit, 'topicId'>) {
  return useJoutioSend((value: V) => sending(editTopic, topicEdit(topicId, fields(value))), {
    optimistic: (value) => [
      optimistic(topicQuery, topicId, (topic) => applyTopicEdit(topic, topicEdit(topicId, fields(value)))),
    ],
  })
}

/** Noms du sujet (français obligatoire, anglais facultatif), en une commande. */
export const useUpdateTopicNames = (topicId: string) =>
  useEditTopic(topicId, (names: Partial<Record<Language, string>>) => ({ names: names as Record<string, string> }))

export const useUpdateTopicCategory = (topicId: string) =>
  useEditTopic(topicId, (category: string) => ({ category: category as TopicEdit['category'] }))

/** Vignette ; `null` la retire. */
export const useUpdateTopicImage = (topicId: string) =>
  useEditTopic(topicId, (imageUrl: string | null) => ({ imageUrl: imageUrl ?? '' }))

/** Pictogramme ; `null` le retire. */
export const useUpdateTopicPictogram = (topicId: string) =>
  useEditTopic(topicId, (pictogramUrl: string | null) => ({ pictogramUrl: pictogramUrl ?? '' }))

/** Description dans une langue ; vide ou `null`, elle est retirée. */
export const useUpdateTopicDescription = (topicId: string) =>
  useEditTopic(topicId, ({ description, language }: { description: string | null; language: Language }) => ({
    descriptions: { [language]: description ?? '' },
  }))

/** Titres par palier ; `null` efface tout (repli « Or · Sujet »). */
export const useUpdateTopicTitles = (topicId: string) =>
  useEditTopic(topicId, (titles: TopicTitles | null) => ({ titles: titles ?? {} }))

/** Un changement d'état du sujet (`publish-topic`, `unpublish-topic`), visible dès l'envoi. */
const useTopicStatus = (topicId: string, command: typeof publishTopic, status: 'PUBLISHED' | 'DRAFT') =>
  useJoutioSend<void>(() => sending(command, { topicId }), {
    optimistic: () => [optimistic(topicQuery, topicId, (topic) => ({ ...topic, status }))],
  })

export const usePublishTopic = (topicId: string) => useTopicStatus(topicId, publishTopic, 'PUBLISHED')
export const useDraftTopic = (topicId: string) => useTopicStatus(topicId, unpublishTopic, 'DRAFT')

/** Supprime un brouillon : il quitte Mes sujets (et « À traiter ») sur place. */
export function useDeleteTopic(topicId: string, userId: string) {
  return useJoutioSend<void>(() => sending(deleteTopic, { topicId }), {
    optimistic: () => [
      optimistic(topicsByMemberQuery, userId, (list) => ({
        ...list,
        topics: list.topics.filter((topic) => topic.topicId !== topicId),
      })),
    ],
  })
}

/* ───────────── Questions ───────────── */

export interface QuestionSave {
  /** Question modifiée ; absente pour une création. */
  questionId?: string
  operations: readonly QuestionOperation[]
  /** Clôt les signalements ouverts de la question après correction (`RESOLVED`). */
  resolveReports?: boolean
}

export interface QuestionSaved {
  id: string
  /** Faux si la question est enregistrée mais ses signalements sont restés ouverts. */
  reportsResolved: boolean
}

/** Les signalements ouverts d'une question, lus dans la file du sujet (`question-reports`) en cache ou relue. */
async function openReportIds(
  http: HttpClient,
  client: QueryClient,
  userId: string,
  topicId: string,
  questionId: string,
) {
  const key = questionReportsKey(userId, topicId)
  const cached = client.getQueryData<{ value: { payload: { questions: ReportedQuestions } } | null }>([
    'joutio-query',
    questionReportsQuery.name,
    key,
  ])?.value?.payload
  const file =
    cached ?? (await readQueryValue<{ questions: ReportedQuestions }>(http, questionReportsQuery.name, key))?.payload
  return (
    file?.questions
      .find((item) => item.question.questionId === questionId)
      ?.reports.filter((report) => report.status === 'OPEN')
      .map((report) => report.reportId) ?? []
  )
}

type ReportedQuestions = { question: { questionId: string }; reports: { reportId: string; status: string }[] }[]

/** Clôt tous les signalements ouverts d'une question, un `resolve-question-report` par signalement. */
async function resolveAll(
  http: HttpClient,
  client: QueryClient,
  userId: string,
  topicId: string,
  questionId: string,
  resolution: 'RESOLVED' | 'DISMISSED',
) {
  const reportIds = await openReportIds(http, client, userId, topicId, questionId)
  await Promise.all(
    reportIds.map((reportId) => sendJoutioCommand(http, resolveQuestionReport, { reportId, resolution, note: null })),
  )
}

/**
 * Enregistre une question (création ou modification). La liste de l'éditeur reçoit les opérations acceptées, même en
 * cas d'échec partiel ; `resolveReports` clôt ensuite ses signalements ouverts (`userId` : le lecteur de la file).
 */
export function useSaveQuestion(topicId: string, userId?: string) {
  const { http, clock } = useJoutio()
  const client = useQueryClient()
  const now = () => new Date(clock()).toISOString()
  return useMutation({
    mutationKey: authoringKeys.mutations.saveQuestion(),
    mutationFn: async ({ questionId, operations, resolveReports }: QuestionSave): Promise<QuestionSaved> => {
      const id = await saveQuestion(http, topicId, questionId, operations)
      if (!resolveReports || !userId) return { id, reportsResolved: !resolveReports }
      try {
        await resolveAll(http, client, userId, topicId, id, 'RESOLVED')
        changeQuestion(client, topicId, id, { openReportCount: 0 })
        return { id, reportsResolved: true }
      } catch {
        return { id, reportsResolved: false }
      }
    },
    onSuccess: ({ id }, { questionId, operations }) => {
      applyOperations(client, topicId, id, operations, now())
      if (questionId && operations.length > 0) reopenIfRejected(client, topicId, questionId)
    },
    onError: (error) => {
      if ('completedOperations' in error && 'questionId' in error && typeof error.questionId === 'string') {
        applyOperations(client, topicId, error.questionId, error.completedOperations as QuestionOperation[], now())
      }
    },
  })
}

/** Une question rejetée qu'on modifie repasse en attente de modération. */
function reopenIfRejected(client: QueryClient, topicId: string, questionId: string) {
  const question = client.getQueryData(authoringKeys.questions(topicId))?.find((item) => item.questionId === questionId)
  if (question?.status === 'REJECTED')
    changeQuestion(client, topicId, questionId, { status: 'PENDING', rejectionReason: null })
}

/** Approuve ou rejette une question en attente ; « À traiter » et les compteurs suivent par leurs ressources. */
export function useModerateQuestion(topicId: string) {
  const client = useQueryClient()
  return useJoutioSend(
    ({ questionId, decision, reason }: { questionId: string; decision: 'approve' | 'reject'; reason?: string }) =>
      decision === 'approve'
        ? sending(approveQuestion, { questionId, note: null })
        : sending(rejectQuestion, { questionId, reason: reason ?? '' }),
    {
      accepted: ({ questionId, decision }) =>
        changeQuestion(client, topicId, questionId, {
          status: decision === 'approve' ? 'APPROVED' : 'REJECTED',
          suspended: false,
          archived: false,
        }),
    },
  )
}

/** Archive une question, ou la restaure (retour en attente). */
export function useArchiveQuestion(topicId: string) {
  const client = useQueryClient()
  return useJoutioSend(
    ({ questionId, restore }: { questionId: string; restore?: boolean }) =>
      sending(restore ? restoreQuestion : archiveQuestion, { questionId, note: null }),
    {
      accepted: ({ questionId, restore }) =>
        changeQuestion(client, topicId, questionId, {
          status: restore ? 'PENDING' : 'ARCHIVED',
          archived: !restore,
          suspended: false,
        }),
    },
  )
}

export function useDeleteQuestion(topicId: string) {
  const client = useQueryClient()
  return useJoutioSend((questionId: string) => sending(deleteQuestion, { questionId, note: null }), {
    accepted: (questionId) => removeQuestion(client, topicId, questionId),
  })
}

/** « Clore sans modifier » : les signalements ouverts de la question sont écartés (`DISMISSED`). */
export function useDismissReports(topicId: string, userId: string) {
  const { http } = useJoutio()
  const client = useQueryClient()
  return useMutation({
    mutationFn: (questionId: string) => resolveAll(http, client, userId, topicId, questionId, 'DISMISSED'),
    onSuccess: (_, questionId) => changeQuestion(client, topicId, questionId, { openReportCount: 0 }),
  })
}

/* ───────────── Équipe ───────────── */

export type TeamChange = { member: TeamMember; remove?: false } | { member: Pick<TeamMember, 'userId'>; remove: true }

/** Ajoute un membre, change son rôle ou le retire ; l'équipe (`topic-team`) change dès l'envoi. */
export function useTeamChange(topicId: string) {
  return useJoutioSend(
    (change: TeamChange) =>
      change.remove
        ? sending(removeTopicMember, { topicId, userId: change.member.userId })
        : sending(setTopicMember, { topicId, userId: change.member.userId, role: change.member.role }),
    {
      optimistic: (change) => [
        optimistic(topicTeamQuery, topicId, (team) => {
          const others = team.members.filter((member) => member.userId !== change.member.userId)
          return {
            ...team,
            members: change.remove ? others : [...others, { userId: change.member.userId, role: change.member.role }],
          }
        }),
      ],
    },
  )
}

/* ───────────── Signalements ───────────── */

export interface QuestionReport {
  gameId: string
  reasons: QuestionReportReason[]
  comment?: string
  language?: Language
}

/** Signale une question jouée dans une partie terminée (au moins un motif) : la modération le traite. */
export function useReportQuestion() {
  return useJoutioSend(({ questionId, report }: { questionId: string; report: QuestionReport }) =>
    sending(reportQuestionCommand, {
      questionId,
      gameId: report.gameId,
      reasons: report.reasons,
      comment: report.comment ?? null,
      language: report.language ?? null,
    }),
  )
}

export interface PlayerReport {
  reasons: UserReportReason[]
  comment?: string
  /** Partie terminée d'où part le signalement. */
  gameId?: string
}

/** Signale un joueur (au moins un motif). */
export function useReportUser() {
  return useJoutioSend(({ userId, report }: { userId: string; report: PlayerReport }) =>
    sending(reportPlayerCommand, {
      userId,
      reasons: report.reasons,
      comment: report.comment ?? null,
      gameId: report.gameId ?? null,
    }),
  )
}

/** Notification de contenu illicite (LCEN/DSA), avec ou sans compte. */
export function useSubmitContentNotice() {
  return useCommand(authoringKeys.mutations.contentNotice(), (notice: ContentNoticeRequest, { http }) =>
    submitContentNotice(http, notice),
  )
}
