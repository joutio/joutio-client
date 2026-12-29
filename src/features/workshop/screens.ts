import type { ApiParams } from '../../core/api/types.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

/**
 * Un sujet de l'atelier a changé (l'id est le sujet), ou le Premium du joueur (plafonds, gel). `MODERATION` : le staff
 * ouvre aussi les sujets dont il n'est pas membre ; un joueur ordinaire ne reçoit jamais ce signal.
 */
const workshop = (topicId: string) => [
  { type: 'WORKSHOP', id: topicId } as const,
  'ACCOUNT' as const,
  'MODERATION' as const,
]

/** Mes sujets : plafonds, sujets qui m'attendent, la page de mes sujets. */
export const useWorkshopScreen = () =>
  useScreenPages('/api/screens/workshop', {}, { triggers: ['WORKSHOP', 'ACCOUNT'], pageOf: (screen) => screen.topics })

/** Saisie minimale du nom d'un sujet avant de chercher un homonyme. */
export const MIN_TOPIC_NAME_LOOKUP = 3

/** Nom d'un sujet : le sujet publié qui porte déjà ce nom ; sans signal, relu à chaque saisie (temporisée par l'app). */
export const useSameNameScreen = (name: string) =>
  useScreen(
    '/api/screens/workshop/same-name',
    { query: { name } },
    {
      triggers: [],
      enabled: name.trim().length >= MIN_TOPIC_NAME_LOOKUP,
    },
  )

/** Mon sujet, toutes langues (l'édition). */
export const useWorkshopTopicScreen = (topicId: string) =>
  useScreen('/api/screens/workshop/{topicId}', { path: { topicId } }, { triggers: workshop(topicId) })

/** L'équipe d'un sujet. */
export const useTeamScreen = (topicId: string) =>
  useScreen('/api/screens/workshop/{topicId}/team', { path: { topicId } }, { triggers: workshop(topicId) })

/** Les joueurs à inviter dont le pseudonyme commence par `q` ; sans signal. */
export const useTeamCandidatesScreen = (topicId: string, q: string) =>
  useScreen(
    '/api/screens/workshop/{topicId}/team/candidates',
    { path: { topicId }, query: { q } },
    {
      triggers: [],
      enabled: q.trim() !== '',
    },
  )

export type WorkshopQuestionFilters = NonNullable<
  ApiParams<'get', '/api/screens/workshop/{topicId}/questions'>['query']
>

/** Les questions d'un sujet que le joueur voit, filtrées, en pages. */
export const useWorkshopQuestionsScreen = (topicId: string, filters: WorkshopQuestionFilters) =>
  useScreenPages(
    '/api/screens/workshop/{topicId}/questions',
    { path: { topicId }, query: filters },
    {
      triggers: workshop(topicId),
      pageOf: (screen) => screen.page,
    },
  )

/** L'éditeur d'une question, toutes langues. */
export const useQuestionEditorScreen = (topicId: string, questionId: string) =>
  useScreen(
    '/api/screens/workshop/{topicId}/questions/{questionId}',
    { path: { topicId, questionId } },
    {
      triggers: workshop(topicId),
    },
  )

export type ModerationSort = NonNullable<
  NonNullable<ApiParams<'get', '/api/screens/workshop/{topicId}/moderation'>['query']>['sort']
>

/** La modération d'un sujet : questions à valider, en pages, et questions signalées, dans le même ordre. */
export const useModerationScreen = (topicId: string, sort: ModerationSort = 'RECENT') =>
  useScreenPages(
    '/api/screens/workshop/{topicId}/moderation',
    { path: { topicId }, query: { sort } },
    {
      triggers: workshop(topicId),
      pageOf: (screen) => screen.pending,
    },
  )

/** Les signalements d'une question. */
export const useQuestionReportsScreen = (topicId: string, questionId: string) =>
  useScreen(
    '/api/screens/workshop/{topicId}/questions/{questionId}/reports',
    { path: { topicId, questionId } },
    {
      triggers: workshop(topicId),
    },
  )

/**
 * Un signalement, lien d'une notification `QUESTION_REPORTED` : le sujet n'est connu qu'à la lecture, l'écran se
 * relit donc sur tout signal `WORKSHOP`, et sur `MODERATION` pour le staff.
 */
export const useQuestionReportScreen = (reportId: string) =>
  useScreen(
    '/api/screens/workshop/reports/{reportId}',
    { path: { reportId } },
    { triggers: ['WORKSHOP', 'MODERATION'] },
  )
