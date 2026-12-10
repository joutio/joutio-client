import type { MasteryTier } from '../profile/types.js'
import type { SearchResponse } from '../../core/types/common.js'

/** Noms d'un sujet par langue (`fr` requis, `en` facultatif). */
export type TopicNames = Record<string, string>

export type TopicStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

/** Tri du catalogue (`TopicSort` de `joutio-theme-domain`). */
export type TopicSort = 'POPULAR' | 'MOST_PLAYED' | 'ALPHA' | 'RECENT' | 'TRENDING'

export interface TopicCardView {
  topicId: string
  names: TopicNames
  /** Description française (contrat initial) ; préférer `descriptions` et `topicDescription`. */
  description: string | null
  /** Description par langue (2026-11-13), absente d'un BFF plus ancien. */
  descriptions?: TopicNames
  category: string | null
  /** Vignette (celle de `TopicCard`). */
  imageUrl: string | null
  /** Bannière panoramique de la fiche sujet. */
  bannerUrl: string | null
  /** Pictogramme carré de la tuile du catalogue (`TopicTile`) ; repli : vignette, puis catégorie. */
  pictogramUrl: string | null
  followersCount: number
  questionsCount: number
  followed: boolean
  status: TopicStatus
  /** Badge « Officiel » (2026-11-15) : sujet éditorial de Joutio ; absent d'un BFF plus ancien. */
  official?: boolean
  /** Titres thématiques par langue puis palier (fiche du sujet) ; absent des cartes composées par le BFF. */
  titles?: Record<string, Record<string, string>>
}

/** `GET /api/topics/facets` : nombre de sujets par univers pour une recherche. */
export interface TopicFacetsView {
  total: number
  categories: { category: string; label: string; count: number }[]
}

/** En-tête et onglet Progression de la Fiche sujet, composés par `useTopicOverview`. */
export interface TopicOverviewView {
  topic: TopicCardView
  /** Titres thématiques par langue puis palier (`{ fr: { OR: "Connétable" } }`). Absent : repli « palier · sujet ». */
  titles: Record<string, Record<string, string>> | null
  myRank: number | null
  myProgress: TopicProgressView | null
  permissions?: import('../authoring/types.js').TopicPermissions
  canManage: boolean
}

export interface TopicProgressView {
  xp: number
  /** Parties humaines terminées dans le sujet (condition du premier titre). */
  games: number
  tier: MasteryTier
  tierProgressPercent: number
  tierRemainingXp: number
  nextTier: MasteryTier | null
  completedQuestions: number
  totalQuestions: number
  completionPercent: number
}

export type LeaderboardPeriod = 'ALL_TIME' | 'MONTHLY'
export type LeaderboardScope = 'WORLD' | 'FOLLOWING' | 'COUNTRY'

/** `GET /api/topics/{id}/leaderboard`. */
export interface TopicLeaderboardView {
  entries: SearchResponse<LeaderboardEntryView>
  me: LeaderboardEntryView | null
}

export interface LeaderboardEntryView {
  rank: number
  userId: string
  pseudonym: string
  avatarOptions: string | null
  country: string | null
  /** Elo global (bordure d'avatar). */
  rating: number
  /** XP de la période du classement (depuis toujours, ou du mois). */
  xp: number
  suspended: boolean
  /** Premium accordé (badge après le pseudonyme) ; un admin n'en a pas d'office. */
  premium: boolean
}

/** Référence courte d'un sujet, présente dans de nombreuses vues du BFF. */
export interface TopicRefView {
  topicId: string
  names: TopicNames
  category: string | null
  imageUrl: string | null
  pictogramUrl: string | null
  /** Titres thématiques par langue puis palier (`{ fr: { OR: "Connétable" } }`) ; absent : repli « palier · sujet ». */
  titles?: Record<string, Record<string, string>> | null
  /** Badge « Officiel » (2026-11-15). */
  official?: boolean
}

/** Portée « Mes thèmes » de la feuille Filtres de Sujets (`sujets.md` § 2). */
export type TopicScope = 'ALL' | 'FOLLOWED' | 'MINE'

/** Filtres du catalogue ; `getCataloguePage` décrit les écarts BFF mockés (`sujets.md` § 5). */
export interface CatalogueFilters {
  query: string
  /** Univers choisis ; vide = tous. */
  categories: readonly string[]
  sort: TopicSort
  hideFollowed: boolean
  /** Uniquement les sujets suivis (onglet Suivis de l'Accueil, « Mes thèmes › Suivis ») : `followed=true`. */
  followed?: boolean
  /**
   * Uniquement mes sujets publiés (« Mes thèmes › Mes sujets »), exclusif de `followed` : composés de la ressource
   * `topics-by-member` et filtrés par le client.
   */
  mine?: boolean
  /** Taille de page envoyée au BFF ; 20 par défaut. */
  size?: number
}

/** Filtres d'un classement paginé (Tous les classements). */
export interface RankingFilters {
  period: LeaderboardPeriod
  scope: LeaderboardScope
  /** `YYYY-MM`, utilisé par la période mensuelle. */
  month?: string
}

export interface TopicPage {
  topics: TopicCardView[]
  last: boolean
  page: number
}

/** `GET /api/topics` (theme) : une carte des pages du catalogue, sans le suivi du lecteur. */
export interface TopicCardResponse {
  topicId: string
  names: TopicNames
  descriptions: TopicNames
  category: string | null
  imageUrl: string | null
  bannerUrl: string | null
  pictogramUrl: string | null
  followers: number
  games: number
  approvedQuestions: number
  status: TopicStatus
  official: boolean
  creatorId: string
  titles: Record<string, Record<string, string>>
}

/**
 * Entrée brute du classement (`LeaderboardEntry`, leaderboard) : joueur, pays (filtre « pays ») et XP de la période ;
 * l'identité vient de `profile`.
 */
export interface LeaderboardEntryResponse {
  topicId: string
  playerId: string
  xp: number
  country: string | null
}

/** Le rang d'un joueur dans un classement (`LeaderboardRank`). */
export interface LeaderboardRankResponse {
  entry: LeaderboardEntryResponse
  rank: number
}

/** `GET /api/topics/{id}/leaderboard` : une page du classement et le rang du lecteur. */
export interface TopicBoardResponse {
  page: SearchResponse<LeaderboardEntryResponse>
  me: LeaderboardRankResponse | null
}
