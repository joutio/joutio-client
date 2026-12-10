import type { Language } from '../../../core/types/common.js'
import type { TopicResponse } from '../../topics/domain/topic-resource.js'

/**
 * Les changements optimistes d'un sujet, un par commande, comme `Topic.apply` appliquera leur fait côté serveur. Une
 * description ou une URL vide est effacée (`null`).
 */

const emptyAsNull = (value: string | null) => {
  if (value === null || value.trim() === '') return null
  return value
}

export const withTopicName = (topic: TopicResponse, language: Language, name: string): TopicResponse => ({
  ...topic,
  names: { ...topic.names, [language]: name },
})

export function withTopicDescription(
  topic: TopicResponse,
  language: Language,
  description: string | null,
): TopicResponse {
  const descriptions = { ...topic.descriptions }
  const kept = emptyAsNull(description)
  if (kept === null) {
    delete descriptions[language]
  } else {
    descriptions[language] = kept
  }
  return { ...topic, descriptions }
}

export const withTopicTitles = (
  topic: TopicResponse,
  language: Language,
  titles: Record<string, string>,
): TopicResponse => ({ ...topic, titles: { ...topic.titles, [language]: titles } })

/** Le champ média d'un sujet que change chaque commande d'URL. */
export type TopicMedia = 'imageUrl' | 'bannerUrl' | 'pictogramUrl'

export const withTopicMedia = (topic: TopicResponse, media: TopicMedia, url: string | null): TopicResponse => ({
  ...topic,
  [media]: emptyAsNull(url),
})
