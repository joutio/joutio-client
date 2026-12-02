import { topicNameKey } from '../../authoring/domain/topic-name.js'
import type { CatalogueFilters, TopicCardView, TopicFacetsView } from '../types.js'

const matches = (card: TopicCardView, query: string) => {
  const key = topicNameKey(query)
  return !key || Object.values(card.names).some((name) => topicNameKey(name).includes(key))
}

/**
 * « Mes thèmes › Mes sujets » (`sujets.md` § 2) : mes sujets publiés filtrés comme le catalogue (recherche, univers),
 * puis triés ; « Nouveautés » garde l'ordre de la liste (le plus récemment modifié d'abord).
 */
export function filterMyTopics(cards: readonly TopicCardView[], filters: CatalogueFilters): TopicCardView[] {
  const kept = cards.filter(
    (card) =>
      matches(card, filters.query) &&
      (filters.categories.length === 0 || (card.category !== null && filters.categories.includes(card.category))),
  )
  switch (filters.sort) {
    case 'POPULAR':
      return [...kept].sort((a, b) => b.followersCount - a.followersCount)
    case 'ALPHA':
      return [...kept].sort((a, b) => (a.names.fr ?? '').localeCompare(b.names.fr ?? '', 'fr'))
    default:
      return kept
  }
}

/** Facettes de mes sujets publiés pour une recherche : nombre de sujets par univers. */
export function myTopicsFacets(cards: readonly TopicCardView[], query: string): TopicFacetsView {
  const counts = new Map<string, number>()
  for (const card of cards)
    if (card.category && matches(card, query)) counts.set(card.category, (counts.get(card.category) ?? 0) + 1)
  return {
    total: [...counts.values()].reduce((sum, count) => sum + count, 0),
    categories: [...counts].map(([category, count]) => ({ category, label: category, count })),
  }
}
