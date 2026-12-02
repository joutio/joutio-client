import type { CommandBody } from '../../../core/catalog/catalog.js'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'

/** Modification d'un sujet (`edit-topic`) : un champ absent reste inchangé. */
export type TopicEdit = CommandBody<'edit-topic'>

/** Le corps de `edit-topic` qui ne change que `fields`. */
export const topicEdit = (topicId: string, fields: Omit<TopicEdit, 'topicId'>): TopicEdit => ({ topicId, ...fields })

const url = (patch: string | null | undefined, current: string | null) =>
  patch == null ? current : patch === '' ? null : patch

/** Le sujet après la modification, comme theme l'appliquera (`TopicPatch.applyTo`) : changement optimiste. */
export function applyTopicEdit(topic: TopicResponse, edit: TopicEdit): TopicResponse {
  const descriptions = { ...topic.descriptions }
  for (const [language, text] of Object.entries(edit.descriptions ?? {})) {
    if (text.trim() === '') delete descriptions[language]
    else descriptions[language] = text
  }
  return {
    ...topic,
    names: { ...topic.names, ...(edit.names ?? {}) },
    descriptions,
    category: edit.category ?? topic.category,
    imageUrl: url(edit.imageUrl, topic.imageUrl),
    bannerUrl: url(edit.bannerUrl, topic.bannerUrl),
    pictogramUrl: url(edit.pictogramUrl, topic.pictogramUrl),
    titles: edit.titles ?? topic.titles,
  }
}
