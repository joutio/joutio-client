import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { ModerationTopicsFilters } from '../screens.js'
import type { ModerationTopicItem } from '../types.js'

/** Filtre de Modération › Sujets, un seul à la fois. */
export type ModerationTopicFilter = 'todo' | 'official' | 'all' | 'drafts' | 'closed'

/** Les filtres dans l'ordre des puces, et ce que chacun demande au serveur. */
export const MODERATION_TOPIC_FILTERS: readonly {
  value: ModerationTopicFilter
  label: MessageKey
  query: Pick<ModerationTopicsFilters, 'official' | 'status' | 'closed' | 'todo'>
}[] = [
  { value: 'todo', label: 'workshop.todo', query: { todo: true } },
  { value: 'official', label: 'moderation.official', query: { official: true } },
  { value: 'all', label: 'home.all', query: {} },
  { value: 'drafts', label: 'moderation.drafts', query: { status: 'DRAFT' } },
  { value: 'closed', label: 'moderation.closed', query: { closed: true } },
]

export type ModerationTopicSort = NonNullable<ModerationTopicsFilters['sort']>

/** Les tris, le premier par défaut. */
export const MODERATION_TOPIC_SORTS: readonly { value: ModerationTopicSort; label: MessageKey }[] = [
  { value: 'UPDATED', label: 'moderation.sortUpdated' },
  { value: 'POPULAR', label: 'topics.sortPopular' },
  { value: 'MOST_PLAYED', label: 'topics.sortPlayed' },
  { value: 'RECENT', label: 'topics.sortRecent' },
]

/** « par Sofia · Publié · 52 questions » : fermé l'emporte sur le statut ; sans créateur servi, il est omis. */
export function moderationTopicSummary(
  { creatorPseudonym, status, closed, approvedQuestions }: Omit<ModerationTopicItem, 'topic' | 'todo'>,
  t: Translator,
): string {
  const state = closed ? 'moderation.closedStatus' : status === 'DRAFT' ? 'workshop.draft' : 'workshop.publishedStatus'
  return [
    ...(creatorPseudonym ? [t('workshop.byCreator', { name: creatorPseudonym })] : []),
    t(state),
    t(approvedQuestions > 1 ? 'topic.questionsMany' : 'topic.questionsOne', { count: approvedQuestions }),
  ].join(' · ')
}
