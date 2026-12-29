import type { MessageKey } from '../../../core/i18n/translate.js'
import type { StaffTopicsFilters } from '../screens.js'

export type StaffTopicState = 'published' | 'drafts' | 'closed' | 'all'

/** Ce que le staff ajoute aux filtres de l'onglet Sujets ; tout se cumule. */
export interface StaffTopicFilter {
  /** Une question à valider ou signalée. */
  todo: boolean
  /** Le sujet est visé par une notification qui attend une décision. */
  reported: boolean
  official: boolean
  state: StaffTopicState
}

/** Au départ, le staff voit le même catalogue que les joueurs. */
export const NO_STAFF_TOPIC_FILTER: StaffTopicFilter = {
  todo: false,
  reported: false,
  official: false,
  state: 'published',
}

/** Les états dans leur ordre, le premier par défaut, et ce que chacun demande au serveur : un sujet fermé est un brouillon. */
export const STAFF_TOPIC_STATES: readonly {
  value: StaffTopicState
  label: MessageKey
  query: Pick<StaffTopicsFilters, 'status' | 'closed'>
}[] = [
  { value: 'published', label: 'topics.published', query: { status: 'PUBLISHED' } },
  { value: 'drafts', label: 'topics.drafts', query: { status: 'DRAFT', closed: false } },
  { value: 'closed', label: 'topics.closed', query: { closed: true } },
  { value: 'all', label: 'home.all', query: {} },
]

export const staffTopicQuery = ({
  todo,
  reported,
  official,
  state,
}: StaffTopicFilter): Pick<StaffTopicsFilters, 'todo' | 'reported' | 'official' | 'status' | 'closed'> => ({
  ...(todo && { todo }),
  ...(reported && { reported }),
  ...(official && { official }),
  ...STAFF_TOPIC_STATES.find(({ value }) => value === state)?.query,
})

/** Réglages du staff qui s'écartent du départ, pour le badge du bouton Filtres. */
export const staffTopicFilterCount = ({ todo, reported, official, state }: StaffTopicFilter) =>
  Number(todo) + Number(reported) + Number(official) + Number(state !== NO_STAFF_TOPIC_FILTER.state)
