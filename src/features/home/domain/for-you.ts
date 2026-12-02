import type { TopicCardView } from '../../topics/types.js'

/** Taille de chaque rail de l'Accueil. */
export const HOME_RAIL_SIZE = 10

/**
 * « Pour toi » : un sujet par univers d'abord (diversité), dans l'ordre des centres d'intérêt, puis le complément dans
 * l'ordre reçu, jusqu'à `limit`. `cards` arrive groupé par univers (`GET /api/topics/recommended`).
 */
export function pickForYou(cards: readonly TopicCardView[], limit = HOME_RAIL_SIZE): TopicCardView[] {
  const categories = new Set<string | null>()
  const firsts = cards.filter((card) => !categories.has(card.category) && categories.add(card.category))
  const picked = new Set(firsts)
  return [...firsts, ...cards.filter((card) => !picked.has(card))].slice(0, limit)
}
