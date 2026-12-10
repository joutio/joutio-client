import type { QueryPayload } from '../../core/catalog/catalog.js'
import type { Language } from '../../core/types/common.js'

/** Motifs de signalement d'un joueur (surface BFF). */
export type UserReportReason = 'HARASSMENT' | 'HATE_SPEECH' | 'INAPPROPRIATE_CONTENT' | 'CHEATING' | 'SPAM' | 'OTHER'
/** `COPYRIGHT` (2026-11-15) : image ou contenu protégé (droit d'auteur, droit à l'image). */
export type QuestionReportReason = 'QUESTION' | 'IMAGE' | 'ANSWERS' | 'COPYRIGHT'

/** Motif d'une notification de contenu illicite (LCEN/DSA, 2026-11-15). */
export type ContentNoticeCategory = 'COPYRIGHT' | 'IMAGE_RIGHTS' | 'IMPERSONATION' | 'OTHER_ILLEGAL'

/** `POST /api/public/content-notices` : notification de contenu illicite, avec ou sans compte. */
export interface ContentNoticeRequest {
  name: string
  email: string
  quality: 'RIGHTS_HOLDER' | 'REPRESENTATIVE' | 'THIRD_PARTY'
  /** Lien du contenu visé, par exemple `go.joutio.com/t/{topicId}`. */
  contentUrl: string
  category: ContentNoticeCategory
  /** 20 à 4 000 caractères. */
  description: string
  rightsEvidence?: string
  goodFaith: boolean
}

/** Endpoint des notifications de contenu. */
export const CONTENT_NOTICES_ENDPOINT = '/api/public/content-notices'

/** Motifs proposés pour un sujet, dans l'ordre d'affichage. */
export const CONTENT_NOTICE_CATEGORIES: readonly ContentNoticeCategory[] = [
  'COPYRIGHT',
  'IMAGE_RIGHTS',
  'IMPERSONATION',
  'OTHER_ILLEGAL',
]

/** Longueur minimale de la description (`ContentNoticeRequest` du BFF). */
export const CONTENT_NOTICE_MIN_DESCRIPTION = 20

/** Choix de réponse d'une question (enum backend `QuestionChoice`). */
export type QuestionChoice = 'A' | 'B' | 'C' | 'D'
export const QUESTION_CHOICES: readonly QuestionChoice[] = ['A', 'B', 'C', 'D']

/** Statut de modération (enum backend `QuestionStatus`). */
export type QuestionModeration = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED' | 'ARCHIVED'

export interface QuestionAnswer {
  choice: QuestionChoice
  text: string
}

/** Contenu localisé d'une question, tel que l'éditeur l'affiche et l'envoie (`QuestionContentRequest`). */
export interface QuestionContent {
  language: Language
  text: string
  answers: QuestionAnswer[]
  /** Description de l'image dans cette langue (lecteurs d'écran), `null` si absente. */
  imageAlt?: string | null
}

/** Un contenu par langue tel que theme le sert (`QuestionContent`) : texte, réponses par choix, description d'image. */
export interface QuestionContentResponse {
  text: string
  answers: Record<QuestionChoice, string>
  imageAlt: string | null
}

/**
 * `GET /api/topics/{id}/questions` : une question de l'atelier (`EditorQuestion`, theme), contenus par langue.
 * `editorQuestionOf` en fait la `QuestionEditorView` de l'éditeur.
 */
export interface EditorQuestionResponse {
  questionId: string
  topicId: string
  contents: Record<string, QuestionContentResponse>
  correctAnswer: QuestionChoice
  imageUrl: string | null
  status: QuestionModeration
  difficulty: string | null
  suspended: boolean
  suspensionReason: string | null
  suspensionNote: string | null
  suspendedAt: string | null
  reinstatedAt: string | null
  archived: boolean
  archiveNote: string | null
  archivedAt: string | null
  restoredAt: string | null
  openReportCount: number
  totalReportCount: number
  lastReportedAt: string | null
  createdAt: string
  updatedAt: string
  creatorId: string
  rejectionReason: string | null
}

/** Question vue par l'éditeur (`editorQuestionOf`) : contenus en liste, réponses dans l'ordre des choix. */
export interface QuestionEditorView {
  questionId: string
  creatorId?: string
  rejectionReason?: string | null
  contents: QuestionContent[]
  correctAnswer: QuestionChoice
  imageUrl: string | null
  status: QuestionModeration
  suspended: boolean
  archived: boolean
  openReportCount: number
  totalReportCount: number
  lastReportedAt: string | null
  createdAt: string
  updatedAt: string | null
}

export type ReportStatus = 'OPEN' | 'RESOLVED' | 'DISMISSED'

/** Signalement vu par l'équipe du sujet, sans identité du signalant (`QuestionReportResponse`, theme). */
export type OwnerQuestionReport = QueryPayload<'question-report-thread'>['reports'][number]

/** La question telle qu'elle était au moment du signalement. */
export type ReportSnapshot = NonNullable<OwnerQuestionReport['snapshot']>

/**
 * `GET /api/topics/{id}/reported-questions` : une question signalée telle qu'elle est, et le fil de ses signalements
 * (`question-report-thread`), suivi ensuite par sa requête.
 */
export interface ReportedQuestionResponse {
  question: EditorQuestionResponse
  thread: QueryPayload<'question-report-thread'>
}

/** Les signalements clos d'une question : combien, et la dernière décision. */
export interface ReportHistory {
  closedCount: number
  lastStatus: ReportStatus
  lastReviewedAt: string
}

/** Une question de la file des signalements : la question, ses signalements ouverts, l'historique des clos. */
export interface ReportedQuestion {
  question: QuestionEditorView
  reports: OwnerQuestionReport[]
  history: ReportHistory | null
}

/** Actions en attente sur un sujet géré (Mes sujets › À traiter), composées de `topic-moderation`. */
export interface TopicTodo {
  topicId: string
  pending: number
  reportedQuestions: number
  suspended: number
}

/** Rôle du joueur sur le sujet, pour les actions (`creation.md`, Tri, actions et rôles). */
export type WorkshopRole = 'creator' | 'admin' | 'writer'

export type QuestionAction = 'archive' | 'restore' | 'delete'

export interface CreateQuestionInput {
  contents: QuestionContent[]
  correctAnswer: QuestionChoice
  imageUrl: string | null
}

/** Statut affiché d'une question (`creation.md` § 1, Questions). */
export type QuestionStatus = 'approved' | 'pending' | 'suspended' | 'rejected' | 'archived'

export type TeamRole = 'CREATOR' | 'ADMIN' | 'WRITER'
export interface TopicPermissions {
  role: TeamRole | null
  canContribute: boolean
  canManage: boolean
  canManageTeam: boolean
  canAddMembers: boolean
}

export interface TeamMember {
  userId: string
  pseudonym: string
  avatarOptions: string | null
  role: TeamRole
  premium: boolean
}

/** L'atelier d'un sujet, composé de ses ressources (`topic`, `topic-popularity`) et des droits du joueur. */
export interface TopicWorkshop {
  topic: import('../topics/types.js').TopicCardView
  permissions: TopicPermissions
  /** Titres par palier saisis par le créateur (`{ fr: { OR: "Connétable" } }`) ; vide ou absent : repli partout. */
  titles?: import('./domain/titles.js').TopicTitles | null
  /** Motif de fermeture par la modération (2026-11-15) ; absent ou `null` : sujet ouvert. */
  closedReason?: string | null
}

/** `GET /api/question-reports/{id}` : où se trouve un signalement (lien d'une notification). */
export interface ReportDetail {
  topicId: string
  questionId: string
}

/** Tris de la liste Questions (`creation.md`). « Plus signalées » n'existe qu'une fois le sujet publié. */
export const QUESTION_SORTS = ['Plus récentes', 'Plus signalées', 'Plus anciennes', 'Ordre alphabétique'] as const
export type QuestionSort = (typeof QUESTION_SORTS)[number]
