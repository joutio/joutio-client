import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { Language } from '../../../core/types/common.js'
import { topicQuery } from '../../topics/query/catalog.js'
import { equippedTopicTitle } from '../domain/equipped-title.js'
import { equippedTitleOf } from '../domain/profile-resource.js'
import type { EquippedTopicTitle } from '../types.js'

/**
 * Titre porté prêt à afficher dans la langue du lecteur : la clé `topicId:TIER` vient du profil, les noms et les titres
 * saisis du sujet viennent de la ressource `topic`. Aucun écran ne compose le libellé.
 */
export function useEquippedTitle(
  equippedKey: string | null | undefined,
  language: Language,
): EquippedTopicTitle | null {
  const equipped = equippedTitleOf(equippedKey ?? null)
  const topic = useJoutioQuery(topicQuery, equipped?.topicId)
  const source = topic.data ? { names: topic.data.names, titles: topic.data.titles } : undefined
  return equippedTopicTitle(equipped, source, language)
}
