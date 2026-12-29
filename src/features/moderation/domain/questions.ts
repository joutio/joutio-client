import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { ModerationQuestionsFilters } from '../screens.js'
import type { StaffQuestionItem } from '../types.js'

/** Filtre de Modération › Questions : un signalement ouvert, ou tous clos. */
export type ModerationQuestionFilter = 'todo' | 'handled'

/** Les filtres dans l'ordre des puces, le premier par défaut, et ce que chacun demande au serveur. */
export const MODERATION_QUESTION_FILTERS: readonly {
  value: ModerationQuestionFilter
  label: MessageKey
  query: Pick<ModerationQuestionsFilters, 'closed'>
}[] = [
  { value: 'todo', label: 'workshop.todo', query: { closed: false } },
  { value: 'handled', label: 'moderation.handled', query: { closed: true } },
]

export type ModerationQuestionSort = NonNullable<ModerationQuestionsFilters['sort']>

/** Les tris, le premier par défaut. */
export const MODERATION_QUESTION_SORTS: readonly { value: ModerationQuestionSort; label: MessageKey }[] = [
  { value: 'RECENT_REPORT', label: 'moderation.sortRecentReport' },
  { value: 'MOST_REPORTS', label: 'moderation.sortMostReports' },
]

/**
 * « Suspendue · 3 signalements · Rois de France » : le sujet en dernier, seul un nom long est tronqué. Le nombre est celui
 * des signalements ouverts, ou de tous une fois la question traitée.
 */
export function moderationQuestionSummary(
  {
    status,
    openReports,
    reports,
    topic,
  }: Pick<StaffQuestionItem, 'status' | 'openReports' | 'reports'> & {
    topic: Pick<StaffQuestionItem['topic'], 'name'>
  },
  t: Translator,
): string {
  const count = openReports || reports
  return [
    ...(status === 'SUSPENDED' ? [t('workshop.suspended')] : []),
    ...(status === 'ARCHIVED' ? [t('workshop.statusArchived')] : []),
    t(count > 1 ? 'workshop.reportsMany' : 'workshop.reportsOne', { count }),
    topic.name,
  ].join(' · ')
}

/** La file à balayer depuis un dossier : la liste chargée, sans doublon, et le rang de sa première question. */
export function moderationQueue(
  pages: readonly Pick<
    SearchResponse<StaffQuestionItem>,
    'content' | 'pageNumber' | 'pageSize' | 'totalElements'
  >[] = [],
) {
  const [first] = pages
  return {
    questions: [...new Set(pages.flatMap(({ content }) => content.map(({ questionId }) => questionId)))],
    // Les plus anciennes pages chargées peuvent être oubliées (`MAX_PAGES`) : la file ne commence pas toujours à 1.
    offset: first ? first.pageNumber * first.pageSize : 0,
    total: first?.totalElements ?? 0,
  }
}
