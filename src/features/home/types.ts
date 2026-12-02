import type { TopicCardView } from '../topics/types.js'

/** Les rails de l'Accueil, composés par le client (`useHome`). */
export interface HomeView {
  /** Les dix sujets suivis les plus récents (`followed-topics`). */
  followedTopics: TopicCardView[]
  /** « En ce moment » : tri `TRENDING` du catalogue, parties des 24 h puis le total. */
  trendingTopics: TopicCardView[]
  /** Nouveautés : tri `RECENT` du catalogue. */
  newTopics: TopicCardView[]
  /** « Pour toi » : sujets recommandés pour les centres d'intérêt, sujets suivis exclus ; vide sans intérêt. */
  recommendedTopics: TopicCardView[]
}
