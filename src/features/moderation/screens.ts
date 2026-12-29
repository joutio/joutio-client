import type { ApiParams } from '../../core/api/types.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

export type ModerationTopicsFilters = NonNullable<ApiParams<'get', '/api/admin/screens/topics'>['query']>

/** Modération › Sujets : tous les sujets, brouillons compris, en pages. */
export const useModerationTopicsScreen = (filters: ModerationTopicsFilters) =>
  useScreenPages('/api/admin/screens/topics', { query: filters }, { triggers: ['MODERATION'], pageOf: (page) => page })

export type ModerationQuestionsFilters = NonNullable<ApiParams<'get', '/api/admin/screens/questions'>['query']>

/** Modération › Questions : les questions signalées de tous les sujets, à traiter ou traitées, en pages. */
export const useModerationQuestionsScreen = (filters: ModerationQuestionsFilters) =>
  useScreenPages(
    '/api/admin/screens/questions',
    { query: filters },
    { triggers: ['MODERATION'], pageOf: (page) => page },
  )

/** Le dossier d'une question signalée, avec l'auteur de chaque signalement. */
export const useModerationQuestionScreen = (questionId: string) =>
  useScreen('/api/admin/screens/questions/{questionId}', { path: { questionId } }, { triggers: ['MODERATION'] })
