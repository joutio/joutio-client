import type { ReadResult } from '../../core/catalog/catalog.js'
/** Palier de maîtrise d'un sujet (`MasteryTier` de `joutio-progression-domain`), mêmes codes que les tokens `tier`. */
export type MasteryTier = 'FER' | 'BRONZE' | 'ARGENT' | 'OR' | 'PLATINE' | 'EMERAUDE' | 'DIAMANT'

/** Titre porté par un joueur : un palier de maîtrise dans un sujet, sans libellé (clé persistée `topicId:TIER`). */
export interface EquippedTitle {
  topicId: string
  tier: MasteryTier
}

/** Titre porté prêt à afficher : le palier sémantique et son libellé dans la langue du lecteur. */
export interface EquippedTopicTitle extends EquippedTitle {
  label: string
}

/** Présence affichée : en ligne, en partie (une partie humaine en cours), hors ligne. */
export type PresenceStatus = 'ONLINE' | 'IN_GAME' | 'OFFLINE'

export type BadgeFamily =
  | 'VOLUME'
  | 'VICTORY'
  | 'MASTERY'
  | 'EXPLOIT'
  | 'SERIES'
  | 'ASSIDUITY'
  | 'SOCIAL'
  | 'CHALLENGES'
  | 'VISION'
  | 'PRECISION'
  | 'SPEED'
  | 'EXPLORATION'
  | 'COLLECTION'

/** Lecture `pseudonym-availability` : `available` vaut aussi pour le pseudonyme actuel du joueur. */
export type PseudonymAvailability = ReadResult<'pseudonym-availability'>

export interface ProgressionView {
  /** Elo global. */
  rating: number
  peakRating: number
  ratedGames: number
}

export interface DuelStatsView {
  played: number
  wins: number
  losses: number
  draws: number
  winPercent: number
  bestScore: number
  currentWinStreak: number
  bestWinStreak: number
}

/** Référence courte d'un joueur, présente dans de nombreuses vues du BFF. */
export interface UserRefView {
  userId: string
  pseudonym: string
  avatarOptions: string | null
  suspended: boolean
  /** Premium accordé (badge après le pseudonyme) ; un admin n'en a pas d'office. */
  premium: boolean
}

export interface PresenceView {
  userId: string
  status: PresenceStatus
  lastSeenAt: string | null
}

/**
 * Fiche d'un joueur, composée par le client (`usePlayerProfile`) de ses ressources : `profile`, `progression`,
 * `player-popularity`, `presence`, `user-status` et la `relation` du lecteur.
 */
export interface PlayerProfileView {
  userId: string
  pseudonym: string
  bio: string | null
  country: string | null
  avatarOptions: string | null
  bannerUrl: string | null
  /** Clé du titre porté (`topicId:TIER`), null si aucun. */
  equippedTitle: string | null
  isMe: boolean
  following: boolean
  presence: PresenceView | null
  progression: ProgressionView | null
  stats: DuelStatsView | null
  followersCount: number
  followingCount: number
  suspended: boolean
  /** Premium accordé (badge après le pseudonyme) ; un admin n'en a pas d'office. */
  premium: boolean
  /** Le joueur courant a bloqué ce joueur : « Débloquer » à la place de Défier et Suivre. */
  blocked: boolean
  bot: boolean
}

/** Un sujet joué par un joueur (lecture `played-topics`, composé avec la ressource `topic`). */
export interface TopicStatView {
  topicId: string
  names: import('../topics/types.js').TopicNames
  /** Catégorie du sujet : couleur de sa part dans le donut. */
  category: string | null
  imageUrl: string | null
  pictogramUrl: string | null
  games: number
  xp: number
  /** Badge « Officiel » (2026-11-15). */
  official?: boolean
}

/** Lecture `head-to-head` : bilan des duels communs. */
export type HeadToHeadView = ReadResult<'head-to-head'>

/**
 * Carte d'un joueur dans une liste d'abonnements ou d'abonnés, composée par le client (`useContactCard`) de ses
 * ressources : `profile`, `user-status`, `presence`, `duel-progress` et la `relation` du lecteur.
 */
export interface PlayerCardView {
  userId: string
  pseudonym: string
  avatarOptions: string | null
  rating: number
  /** Le lecteur suit ce joueur. */
  following: boolean
  presence: PresenceView | null
  suspended: boolean
  /** Premium accordé (badge après le pseudonyme) ; un admin n'en a pas d'office. */
  premium: boolean
}

/** Une partie de l'historique d'un joueur, composée avec ses ressources (`topic`, `profile`, `user-status`). */
export interface GameHistoryItemView {
  gameId: string
  topic: import('../topics/types.js').TopicRefView
  opponent: UserRefView | null
  /** `HUMAN` ou `BOT`. */
  opponentType: string | null
  outcome: import('../game/types.js').GameOutcome
  myScore: number
  opponentScore: number
  /** XP gagnée (null : entraînement contre un bot). */
  xp: number | null
  playedAt: string
}

/** Titres d'un joueur, composés avec la ressource `topic` de chacun. */
export interface TitlesView {
  /** Clé du titre porté (`topicId:TIER`), null si aucun. */
  equippedKey: string | null
  titles: TitleView[]
}

export interface TitleView {
  key: string
  topicId: string
  tier: MasteryTier
  tierProgressPercent: number
  tierRemainingXp: number
  nextTier: MasteryTier | null
  topic: import('../topics/types.js').TopicRefView
  /** Date de déblocage du palier (ISO-8601) ; la liste est triée du plus récent au plus ancien. */
  unlockedAt: string
}

/** Badge en bref (`ProgressionView.BadgeView` du BFF) : séquence du résultat. */
export interface BadgeView {
  code: string
  /** Libellé source (français) du catalogue. */
  label: string
  family: BadgeFamily
  tier: MasteryTier
}

/** Un palier de badge (`BadgeCollectionView.BadgeItemView`). */
export interface BadgeItemView {
  code: string
  /** Libellé source (français) du catalogue. */
  label: string
  tier: MasteryTier
  metric: string
  target: number
  earned: boolean
  /** Compteur courant, plafonné à `target`. */
  progress: number
  /** Date d'obtention (ISO-8601), `null` si le badge n'est pas acquis. */
  earnedAt: string | null
}

/** Lecture `player-badges` : collection par famille. */
export type BadgeCollectionView = ReadResult<'player-badges'>

/** Lecture `player-activity` : série et jours joués (fenêtre de 365 jours par défaut). */
export type ActivityView = ReadResult<'player-activity'>

/** Adversaire d'une partie de l'historique. */
export type HistoryOpponentType = 'HUMAN' | 'BOT'
export type HistoryOutcome = 'ALL' | 'WIN' | 'LOSS' | 'DRAW'
export type HistorySort = 'RECENT' | 'OLDEST'

/** Filtres de l'historique des parties (`historique.md` § 5). */
export interface HistoryFilters {
  topicId?: string
  opponentId?: string
  opponentType?: HistoryOpponentType
  outcome: HistoryOutcome
  sort: HistorySort
}

export type HistoryFilterState = Pick<HistoryFilters, 'opponentType' | 'outcome' | 'sort'>

/** Un sujet joué (lecture `played-topics`) : parties et XP, composé avec la ressource `topic`. */
export type TopicProgressEntry = ReadResult<'played-topics'>[number]

/** Lecture `player-titles` : titres débloqués, le sujet par son id ; le titre porté est dans `profile`. */
export type TitlesResponse = ReadResult<'player-titles'>

/**
 * Une partie de l'historique (lecture `player-games`, game) vue par le joueur (`playerGameOf`), avec l'XP
 * gagnée (`…/games/xp`, progression).
 */
export interface PlayerGameEntry {
  gameId: string
  topicId: string
  opponentId: string | null
  /** `HUMAN` ou `BOT`. */
  opponentType: string | null
  outcome: import('../game/types.js').GameOutcome
  myScore: number
  opponentScore: number
  playedAt: string
  /** XP gagnée (null : entraînement contre un bot, ou pas encore attribuée). */
  xp: number | null
}
