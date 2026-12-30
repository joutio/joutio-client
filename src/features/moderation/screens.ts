import type { ApiParams } from '../../core/api/types.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

/** L'entrée de Modération : combien de joueurs et de contenus attendent. Aussi sur la ligne des Réglages. */
export const useModerationHomeScreen = () =>
  useScreen('/api/admin/screens/moderation', {}, { triggers: ['MODERATION'] })

/** Le dossier d'une question signalée, avec l'auteur de chaque signalement. */
export const useModerationQuestionScreen = (questionId: string) =>
  useScreen('/api/admin/screens/questions/{questionId}', { path: { questionId } }, { triggers: ['MODERATION'] })

export type ModerationPlayersFilters = NonNullable<ApiParams<'get', '/api/admin/screens/players'>['query']>

/** Modération › Joueurs : tous les joueurs de Joutio, en pages ; recherche et filtres se cumulent. */
export const useModerationPlayersScreen = (filters: ModerationPlayersFilters) =>
  useScreenPages('/api/admin/screens/players', { query: filters }, { triggers: ['MODERATION'], pageOf: (page) => page })

/** Le dossier d'un joueur : son compte, son passé et ce qui reste à juger. */
export const useStaffPlayerScreen = (userId: string) =>
  useScreen('/api/admin/screens/players/{userId}', { path: { userId } }, { triggers: ['MODERATION'] })

/** Le même dossier, depuis un signalement : une notification ne porte que lui. */
export const usePlayerReportScreen = (reportId: string) =>
  useScreen('/api/admin/screens/user-reports/{reportId}', { path: { reportId } }, { triggers: ['MODERATION'] })

export type StaffPlayerReportsFilters = NonNullable<
  ApiParams<'get', '/api/admin/screens/players/{userId}/reports'>['query']
>

/** Tous les signalements d'un joueur, à traiter ou traités, en pages. */
export const useStaffPlayerReportsScreen = (userId: string, filters: StaffPlayerReportsFilters) =>
  useScreenPages(
    '/api/admin/screens/players/{userId}/reports',
    { path: { userId }, query: filters },
    { triggers: ['MODERATION'], pageOf: (screen) => screen.reports },
  )

export type ContentNoticesFilters = NonNullable<ApiParams<'get', '/api/admin/screens/content-notices'>['query']>
/** Le tri d'une file de signalements : contenus ou bugs. */
export type ModerationQueueSort = NonNullable<ContentNoticesFilters['sort']>

export type StaffMediaFilters = NonNullable<ApiParams<'get', '/api/admin/screens/media/objects'>['query']>

/** Modération › Médias : les images stockées, en pages ; recherche, filtres et tri se cumulent. */
export const useStaffMediaScreen = (filters: StaffMediaFilters) =>
  useScreenPages(
    '/api/admin/screens/media/objects',
    { query: filters },
    { triggers: ['MODERATION'], pageOf: (screen) => screen.media },
  )

/** Une image stockée, par sa clé. */
export const useStaffMediaObjectScreen = (key: string) =>
  useScreen('/api/admin/screens/media/object', { query: { key } }, { triggers: ['MODERATION'] })

/**
 * Les volumes du stockage, et ce que la purge effacerait (`staffMediaPurgeable`). Lus à part de l'entrée de Modération, que la
 * barre et le Profil lisent aussi : le serveur parcourt tout le stockage.
 */
export const useStaffMediaStats = () => useScreen('/api/admin/media/stats', {}, { triggers: ['MODERATION'] })

/** Ce que les envois de chaque joueur occupent, du plus gros au plus petit, en pages. */
export const useStaffMediaUsageScreen = () =>
  useScreenPages('/api/admin/screens/media/usage', {}, { triggers: ['MODERATION'], pageOf: (screen) => screen })

/** Les contenus notifiés comme illicites, à traiter ou décidés, en pages ; `topicId` : ceux d'un seul sujet. */
export const useContentNoticesScreen = (filters: ContentNoticesFilters) =>
  useScreenPages(
    '/api/admin/screens/content-notices',
    { query: filters },
    { triggers: ['MODERATION'], pageOf: (screen) => screen.notices },
  )

/** Un contenu notifié : ce qu'il vise, qui le notifie et la décision. */
export const useContentNoticeScreen = (noticeId: string) =>
  useScreen('/api/admin/screens/content-notices/{noticeId}', { path: { noticeId } }, { triggers: ['MODERATION'] })

export type BugReportsFilters = NonNullable<ApiParams<'get', '/api/admin/screens/bug-reports'>['query']>

/** Les bugs signalés, à traiter ou traités, en pages. */
export const useBugReportsScreen = (filters: BugReportsFilters) =>
  useScreenPages(
    '/api/admin/screens/bug-reports',
    { query: filters },
    { triggers: ['MODERATION'], pageOf: (screen) => screen.bugs },
  )

/** Un bug signalé : ce qui ne va pas, la capture, et de quoi le reproduire. */
export const useBugReportScreen = (bugId: string) =>
  useScreen('/api/admin/screens/bug-reports/{bugId}', { path: { bugId } }, { triggers: ['MODERATION'] })
