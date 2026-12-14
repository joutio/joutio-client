import type { Language } from '../../../core/types/common.js'
import { titleLabel } from '../../topics/domain/topic-title.js'
import type { TopicLabelSource } from '../../topics/domain/topic-title.js'
import type { EquippedTitle, EquippedTopicTitle } from '../types.js'

/** Titre porté prêt à afficher : le libellé suit le sujet et la langue du lecteur, jamais figé. */
export function equippedTopicTitle(
  equipped: EquippedTitle | null | undefined,
  topic: TopicLabelSource | null | undefined,
  language: Language,
): EquippedTopicTitle | null {
  if (!equipped) return null
  return { ...equipped, label: titleLabel(topic, equipped.tier, language) }
}
