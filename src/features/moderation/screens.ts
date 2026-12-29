import type { ApiParams } from '../../core/api/types.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

export type ModerationTopicsFilters = NonNullable<ApiParams<'get', '/api/admin/screens/topics'>['query']>

/** Modération › Sujets : tous les sujets, brouillons compris, en pages. */
export const useModerationTopicsScreen = (filters: ModerationTopicsFilters) =>
  useScreenPages('/api/admin/screens/topics', { query: filters }, { triggers: ['MODERATION'], pageOf: (page) => page })
