import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import {
  optimistic,
  optimisticPage,
  sendJoutioCommand,
  sending,
  useJoutioSend,
} from '../../../core/catalog/use-joutio-command.js'
import { queryEntryKey, readQueryValue, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { useCommand } from '../../../core/query/use-command.js'
import { useJoutio } from '../../../core/runtime/context.js'
import type { Language } from '../../../core/types/common.js'
import { topicQuery } from '../../topics/query/catalog.js'
import { topicKeys } from '../../topics/query/keys.js'
import { applyOperations, changeQuestion, questionChange, questionRemoval } from '../cache/workshop.js'
import type { QuestionOperation } from '../domain/question-draft.js'
import {
  withTopicDescription,
  withTopicMedia,
  withTopicName,
  withTopicTitles,
  type TopicMedia,
} from '../domain/topic-edit.js'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'
import { questionReportThreadKey } from '../domain/workshop-lists.js'
import {
  addTopicMember,
  approveQuestion,
  archiveQuestion,
  createTopicCommand,
  deleteQuestion,
  deleteTopic,
  dismissQuestionReport,
  publishTopic,
  questionReportThreadQuery,
  rejectQuestion,
  removeTopicMember,
  reportPlayerCommand,
  reportQuestionCommand,
  resolveQuestionReport,
  restoreQuestion,
  unpublishTopic,
  updateTopicBanner,
  updateTopicCategory,
  updateTopicDescription,
  updateTopicImage,
  updateTopicMemberRole,
  updateTopicName,
  updateTopicPictogram,
  updateTopicTitles,
} from '../query/catalog.js'
import { authoringKeys } from '../query/keys.js'
import type { ContentNoticeRequest, QuestionReportReason, TeamRole, UserReportReason } from '../types.js'
import { saveQuestion, submitContentNotice } from '../services/authoring-command.service.js'

/* ───────────── Sujet ───────────── */

/** Univers d'un sujet (enum `TopicCategory` de theme). */
type TopicCategory = TopicResponse['category']

/** Crée un brouillon (`create-topic`) : il entre dans Mes sujets à la prochaine ouverture ; `id` du résultat. */
export function useCreateTopic() {
  return useJoutioSend(({ name, category }: { name: string; category: TopicCategory }) =>
    sending(createTopicCommand, { names: { fr: name }, category, description: null, imageUrl: null }),
  )
}

/** Le nom du sujet dans une langue (`update-topic-name`), visible partout dès l'envoi. */
export const useUpdateTopicName = (topicId: string) =>
  useJoutioSend(
    ({ language, name }: { language: Language; name: string }) => sending(updateTopicName, { topicId, language, name }),
    {
      optimistic: ({ language, name }) => [
        optimistic(topicQuery, topicId, (topic) => withTopicName(topic, language, name)),
      ],
    },
  )

/** La description dans une langue (`update-topic-description`) ; vide ou `null`, elle est retirée. */
export const useUpdateTopicDescription = (topicId: string) =>
  useJoutioSend(
    ({ language, description }: { language: Language; description: string | null }) =>
      sending(updateTopicDescription, { topicId, language, description: description || null }),
    {
      optimistic: ({ language, description }) => [
        optimistic(topicQuery, topicId, (topic) => withTopicDescription(topic, language, description)),
      ],
    },
  )

/** L'univers du sujet (`update-topic-category`). */
export const useUpdateTopicCategory = (topicId: string) =>
  useJoutioSend((category: TopicCategory) => sending(updateTopicCategory, { topicId, category }), {
    optimistic: (category) => [optimistic(topicQuery, topicId, (topic) => ({ ...topic, category }))],
  })

/** Une URL du sujet (vignette, bannière, pictogramme) ; `null` la retire. */
function useUpdateTopicMedia(topicId: string, command: typeof updateTopicImage, media: TopicMedia) {
  return useJoutioSend((url: string | null) => sending(command, { topicId, url: url || null }), {
    optimistic: (url) => [optimistic(topicQuery, topicId, (topic) => withTopicMedia(topic, media, url))],
  })
}

export const useUpdateTopicImage = (topicId: string) => useUpdateTopicMedia(topicId, updateTopicImage, 'imageUrl')
export const useUpdateTopicBanner = (topicId: string) => useUpdateTopicMedia(topicId, updateTopicBanner, 'bannerUrl')
export const useUpdateTopicPictogram = (topicId: string) =>
  useUpdateTopicMedia(topicId, updateTopicPictogram, 'pictogramUrl')

/** Les titres par palier dans une langue (`update-topic-titles`) ; vides, le repli « Or · Sujet » s'applique. */
export const useUpdateTopicTitles = (topicId: string) =>
  useJoutioSend(
    ({ language, titles }: { language: Language; titles: Record<string, string> }) =>
      sending(updateTopicTitles, { topicId, language, titles }),
    {
      optimistic: ({ language, titles }) => [
        optimistic(topicQuery, topicId, (topic) => withTopicTitles(topic, language, titles)),
      ],
    },
  )

/** Un changement d'état du sujet (`publish-topic`, `unpublish-topic`), visible dès l'envoi. */
const useTopicStatus = (topicId: string, command: typeof publishTopic, status: 'PUBLISHED' | 'DRAFT') =>
  useJoutioSend<void>(() => sending(command, { topicId }), {
    optimistic: () => [optimistic(topicQuery, topicId, (topic) => ({ ...topic, status }))],
  })

export const usePublishTopic = (topicId: string) => useTopicStatus(topicId, publishTopic, 'PUBLISHED')
export const useDraftTopic = (topicId: string) => useTopicStatus(topicId, unpublishTopic, 'DRAFT')

/** Supprime un brouillon : il quitte Mes sujets (et « À traiter ») tout de suite. */
export function useDeleteTopic(topicId: string, userId: string) {
  return useJoutioSend<void>(() => sending(deleteTopic, { topicId }), {
    optimistic: () => [
      optimisticPage(topicKeys.mine(userId), (list) => list.filter((topic) => topic.topicId !== topicId)),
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

/** Les signalements ouverts d'une question, lus dans son fil (`question-report-thread`) en cache ou relu. */
async function openReportIds(http: HttpClient, client: QueryClient, userId: string, questionId: string) {
  const key = questionReportThreadKey(userId, questionId)
  const cached = client.getQueryData<QueryEntry<ReportThread>>(
    queryEntryKey(questionReportThreadQuery.name, key),
  )?.payload
  const thread = cached ?? (await readQueryValue<ReportThread>(http, questionReportThreadQuery.name, key))?.payload
  return thread?.reports.filter((report) => report.status === 'OPEN').map((report) => report.reportId) ?? []
}

type ReportThread = { reports: { reportId: string; status: string }[] }

/**
 * Clôt tous les signalements ouverts d'une question, une commande par signalement : `resolve-question-report` après
 * correction, `dismiss-question-report` sans modification.
 */
async function closeAll(
  http: HttpClient,
  client: QueryClient,
  userId: string,
  questionId: string,
  command: typeof resolveQuestionReport,
) {
  const reportIds = await openReportIds(http, client, userId, questionId)
  await Promise.all(reportIds.map((reportId) => sendJoutioCommand(http, command, { reportId, note: null })))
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
        await closeAll(http, client, userId, id, resolveQuestionReport)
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
  return useJoutioSend(
    ({ questionId, decision, reason }: { questionId: string; decision: 'approve' | 'reject'; reason?: string }) =>
      decision === 'approve'
        ? sending(approveQuestion, { questionId, note: null })
        : sending(rejectQuestion, { questionId, reason: reason ?? '' }),
    {
      optimistic: ({ questionId, decision }) => [
        questionChange(topicId, questionId, {
          status: decision === 'approve' ? 'APPROVED' : 'REJECTED',
          suspended: false,
          archived: false,
        }),
      ],
    },
  )
}

/** Archive une question, ou la restaure (retour en attente). */
export function useArchiveQuestion(topicId: string) {
  return useJoutioSend(
    ({ questionId, restore }: { questionId: string; restore?: boolean }) =>
      sending(restore ? restoreQuestion : archiveQuestion, { questionId, note: null }),
    {
      optimistic: ({ questionId, restore }) => [
        questionChange(topicId, questionId, {
          status: restore ? 'PENDING' : 'ARCHIVED',
          archived: !restore,
          suspended: false,
        }),
      ],
    },
  )
}

export function useDeleteQuestion(topicId: string) {
  return useJoutioSend((questionId: string) => sending(deleteQuestion, { questionId, note: null }), {
    optimistic: (questionId) => [questionRemoval(topicId, questionId)],
  })
}

/** « Clore sans modifier » : les signalements ouverts de la question sont écartés (`DISMISSED`). */
export function useDismissReports(topicId: string, userId: string) {
  const { http } = useJoutio()
  const client = useQueryClient()
  return useMutation({
    mutationFn: (questionId: string) => closeAll(http, client, userId, questionId, dismissQuestionReport),
    onSuccess: (_, questionId) => changeQuestion(client, topicId, questionId, { openReportCount: 0 }),
  })
}

/* ───────────── Équipe ───────────── */

/** Un changement d'équipe : ajouter un membre, changer son rôle, le retirer. */
export type TeamChange =
  | { action: 'add'; userId: string; role: TeamRole }
  | { action: 'updateRole'; userId: string; role: TeamRole }
  | { action: 'remove'; userId: string }

/** La commande d'un changement d'équipe. */
function teamCommandOf(topicId: string, change: TeamChange) {
  switch (change.action) {
    case 'add':
      return sending(addTopicMember, { topicId, userId: change.userId, role: change.role })
    case 'updateRole':
      return sending(updateTopicMemberRole, { topicId, userId: change.userId, role: change.role })
    case 'remove':
      return sending(removeTopicMember, { topicId, userId: change.userId })
  }
}

/** L'équipe après un changement, comme `Topic.apply` l'appliquera. */
function teamAfter(team: TopicResponse['team'], change: TeamChange): TopicResponse['team'] {
  const next = { ...team }
  if (change.action === 'remove') {
    delete next[change.userId]
  } else {
    next[change.userId] = change.role
  }
  return next
}

/** Ajoute un membre, change son rôle ou le retire ; l'équipe (`topic`) change dès l'envoi. */
export function useTeamChange(topicId: string) {
  return useJoutioSend((change: TeamChange) => teamCommandOf(topicId, change), {
    optimistic: (change) => [
      optimistic(topicQuery, topicId, (topic) => ({ ...topic, team: teamAfter(topic.team, change) })),
    ],
  })
}

/* ───────────── Signalements ───────────── */

export interface QuestionReport {
  gameId: string
  reasons: QuestionReportReason[]
  comment?: string
  /** Langue dans laquelle la question a été jouée. */
  language: Language
}

/** Signale une question jouée dans une partie terminée (au moins un motif) : la modération le traite. */
export function useReportQuestion() {
  return useJoutioSend(({ questionId, report }: { questionId: string; report: QuestionReport }) =>
    sending(reportQuestionCommand, {
      questionId,
      gameId: report.gameId,
      reasons: report.reasons,
      comment: report.comment ?? null,
      language: report.language,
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
