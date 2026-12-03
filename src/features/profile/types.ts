/** Palier de maîtrise d'un sujet (`MasteryTier` de `joutio-progression-domain`), mêmes codes que les tokens `tier`. */
export type MasteryTier = 'FER' | 'BRONZE' | 'ARGENT' | 'OR' | 'PLATINE' | 'EMERAUDE' | 'DIAMANT'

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

/** `GET /api/profiles/pseudonym-availability?value=` : `available` vaut aussi pour le pseudonyme actuel du joueur. */
export interface PseudonymAvailability {
  pseudonym: string
  valid: boolean
  available: boolean
}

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

/** `RoomView.opponent` / notification `MATCHED` : adversaire enrichi par le BFF (Elo, pays). */
export interface RoomOpponentView extends UserRefView {
  rating: number | null
  country: string | null
}

export interface PresenceView {
  userId: string
  status: PresenceStatus
  lastSeenAt: string | null
}

/**
 * Fiche d'un joueur, composée par le client (`usePlayerProfile`) de ses ressources : `profile`, `progression`,
 * `follow-counts`, `presence`, `player-status` et la `relation` du lecteur.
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

/** Un sujet joué par un joueur (`GET /api/profiles/{id}/topics`, composé avec la ressource `topic`). */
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

/** `GET /api/profiles/{id}/head-to-head?against=` : bilan des duels communs. */
export interface HeadToHeadView {
  played: number
  wins: number
  losses: number
  draws: number
}

/**
 * Carte d'un joueur dans une liste d'abonnements ou d'abonnés, composée par le client (`useContactCard`) de ses
 * ressources : `profile`, `player-status`, `presence`, `progression` et la `relation` du lecteur.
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

/** Une partie de l'historique d'un joueur, composée avec ses ressources (`topic`, `profile`, `player-status`). */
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

/** Déblocage poussé sur `/topic/achievements/{userId}` (`AchievementView` du BFF). */
export interface AchievementView {
  kind: 'BADGE' | 'TITLE'
  code: string | null
  label: string | null
  family: BadgeFamily | null
  tier: string | null
  metric: string | null
  target: number | null
  /** Sujet d'un titre, `null` pour un badge. */
  topicId: string | null
  /** Partie qui a débloqué le badge, `null` hors duel et pour un titre. */
  gameId: string | null
  at: string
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

/** `GET /api/profiles/{id}/badges` : collection par famille. */
export interface BadgeCollectionView {
  earnedCount: number
  totalCount: number
  families: { family: BadgeFamily; badges: BadgeItemView[] }[]
}

/** `GET /api/profiles/{id}/activity` : série et jours joués (fenêtre de 365 jours par défaut). */
export interface ActivityView {
  userId: string
  currentStreak: number
  longestStreak: number
  /** `YYYY-MM-DD`, fuseau d'activité du profil. */
  lastActiveDate: string | null
  totalActiveDays: number
  days: { date: string; games: number }[]
}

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

/** `GET /api/profiles/{id}/topics` (progression) : parties et XP par sujet, des ids seulement. */
export interface TopicProgressEntry {
  topicId: string
  xp: number
  games: number
}

/** `GET /api/profiles/{id}/titles` (progression) : titres débloqués, le sujet par son id. */
export interface TitlesResponse {
  equippedKey: string | null
  titles: Omit<TitleView, 'topic'>[]
}

/**
 * Une partie de l'historique (`GET /api/profiles/{id}/games`, game) vue par le joueur (`playerGameOf`), avec l'XP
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
