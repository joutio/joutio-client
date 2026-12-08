import type { BadgeFamily, BadgeView, MasteryTier } from '../types.js'
import type { BadgeProgressResponse } from './progression-resource.js'

/** Code d'un badge (`Badge` de `joutio-progression-domain`). */
export type BadgeCode = BadgeProgressResponse['badges'][number]

/** Un badge du catalogue : libellé source (français), famille, palier, métrique et cible. */
export interface BadgeDefinition {
  label: string
  family: BadgeFamily
  tier: MasteryTier
  metric: string
  target: number
}

/**
 * Catalogue des badges, miroir de `Badge` (progression) : le serveur ne sert que les codes acquis
 * (`badge-progress`, `game-reward`). Un badge ajouté côté serveur s'ajoute ici (le contrat le refuse sinon).
 */
export const BADGES: Record<BadgeCode, BadgeDefinition> = {
  FIRST_WIN: { label: 'Première victoire', family: 'EXPLOIT', tier: 'BRONZE', metric: 'ONE_SHOT', target: 1 },
  LIGHTNING: { label: 'Éclair', family: 'EXPLOIT', tier: 'ARGENT', metric: 'ONE_SHOT', target: 1 },
  PERFECT: { label: 'Perfectionniste', family: 'EXPLOIT', tier: 'OR', metric: 'ONE_SHOT', target: 1 },
  STREAK_MASTER: { label: 'Série de feu', family: 'EXPLOIT', tier: 'PLATINE', metric: 'ONE_SHOT', target: 1 },
  DUELIST_FER: { label: 'Dueliste de fer', family: 'VOLUME', tier: 'FER', metric: 'HUMAN_DUELS', target: 1 },
  DUELIST_BRONZE: { label: 'Duelliste', family: 'VOLUME', tier: 'BRONZE', metric: 'HUMAN_DUELS', target: 5 },
  DUELIST_ARGENT: { label: 'Bretteur', family: 'VOLUME', tier: 'ARGENT', metric: 'HUMAN_DUELS', target: 15 },
  DUELIST_OR: { label: "Lame d'élite", family: 'VOLUME', tier: 'OR', metric: 'HUMAN_DUELS', target: 40 },
  DUELIST_PLATINE: {
    label: 'Légende des duels',
    family: 'VOLUME',
    tier: 'PLATINE',
    metric: 'HUMAN_DUELS',
    target: 100,
  },
  DUELIST_EMERAUDE: { label: "Maître d'armes", family: 'VOLUME', tier: 'EMERAUDE', metric: 'HUMAN_DUELS', target: 300 },
  DUELIST_DIAMANT: { label: 'Mythe vivant', family: 'VOLUME', tier: 'DIAMANT', metric: 'HUMAN_DUELS', target: 1_000 },
  WINNER_FER: { label: 'Combattant', family: 'VICTORY', tier: 'FER', metric: 'HUMAN_WINS', target: 2 },
  WINNER_BRONZE: { label: 'Vainqueur', family: 'VICTORY', tier: 'BRONZE', metric: 'HUMAN_WINS', target: 5 },
  WINNER_ARGENT: { label: 'Champion', family: 'VICTORY', tier: 'ARGENT', metric: 'HUMAN_WINS', target: 15 },
  WINNER_OR: { label: 'Conquérant', family: 'VICTORY', tier: 'OR', metric: 'HUMAN_WINS', target: 40 },
  WINNER_PLATINE: { label: "Roi de l'arène", family: 'VICTORY', tier: 'PLATINE', metric: 'HUMAN_WINS', target: 100 },
  WINNER_EMERAUDE: {
    label: 'Empereur du quiz',
    family: 'VICTORY',
    tier: 'EMERAUDE',
    metric: 'HUMAN_WINS',
    target: 300,
  },
  WINNER_DIAMANT: { label: 'Légende absolue', family: 'VICTORY', tier: 'DIAMANT', metric: 'HUMAN_WINS', target: 1_000 },
  MASTER_FER: { label: 'Initié', family: 'MASTERY', tier: 'FER', metric: 'TOPIC_MASTERY', target: 1 },
  MASTER_BRONZE: { label: 'Spécialiste', family: 'MASTERY', tier: 'BRONZE', metric: 'TOPIC_MASTERY', target: 500 },
  MASTER_ARGENT: { label: 'Érudit', family: 'MASTERY', tier: 'ARGENT', metric: 'TOPIC_MASTERY', target: 1_500 },
  MASTER_OR: { label: 'Autorité', family: 'MASTERY', tier: 'OR', metric: 'TOPIC_MASTERY', target: 4_000 },
  MASTER_PLATINE: { label: 'Sommité', family: 'MASTERY', tier: 'PLATINE', metric: 'TOPIC_MASTERY', target: 9_000 },
  MASTER_EMERAUDE: { label: 'Oracle', family: 'MASTERY', tier: 'EMERAUDE', metric: 'TOPIC_MASTERY', target: 21_000 },
  MASTER_DIAMANT: { label: 'Panthéon', family: 'MASTERY', tier: 'DIAMANT', metric: 'TOPIC_MASTERY', target: 45_000 },
  SERIES_FER: { label: 'Sur la lancée', family: 'SERIES', tier: 'FER', metric: 'WIN_STREAK', target: 3 },
  SERIES_BRONZE: { label: 'En série', family: 'SERIES', tier: 'BRONZE', metric: 'WIN_STREAK', target: 6 },
  SERIES_ARGENT: { label: 'Imbattable', family: 'SERIES', tier: 'ARGENT', metric: 'WIN_STREAK', target: 15 },
  SERIES_OR: { label: 'Invincible', family: 'SERIES', tier: 'OR', metric: 'WIN_STREAK', target: 35 },
  SERIES_PLATINE: { label: 'Feu sacré', family: 'SERIES', tier: 'PLATINE', metric: 'WIN_STREAK', target: 75 },
  SERIES_EMERAUDE: { label: "Mur d'acier", family: 'SERIES', tier: 'EMERAUDE', metric: 'WIN_STREAK', target: 150 },
  SERIES_DIAMANT: { label: 'Forteresse', family: 'SERIES', tier: 'DIAMANT', metric: 'WIN_STREAK', target: 300 },
  ASSIDUITY_FER: { label: 'Persévérant', family: 'ASSIDUITY', tier: 'FER', metric: 'DAILY_STREAK', target: 3 },
  ASSIDUITY_BRONZE: { label: 'Régulier', family: 'ASSIDUITY', tier: 'BRONZE', metric: 'DAILY_STREAK', target: 7 },
  ASSIDUITY_ARGENT: { label: 'Accro', family: 'ASSIDUITY', tier: 'ARGENT', metric: 'DAILY_STREAK', target: 14 },
  ASSIDUITY_OR: { label: 'Increvable', family: 'ASSIDUITY', tier: 'OR', metric: 'DAILY_STREAK', target: 30 },
  ASSIDUITY_PLATINE: { label: 'Assidu', family: 'ASSIDUITY', tier: 'PLATINE', metric: 'DAILY_STREAK', target: 60 },
  ASSIDUITY_EMERAUDE: {
    label: 'Inébranlable',
    family: 'ASSIDUITY',
    tier: 'EMERAUDE',
    metric: 'DAILY_STREAK',
    target: 120,
  },
  ASSIDUITY_DIAMANT: { label: 'Immortel', family: 'ASSIDUITY', tier: 'DIAMANT', metric: 'DAILY_STREAK', target: 365 },
  PRECISION_FER: { label: 'Rigoureux', family: 'PRECISION', tier: 'FER', metric: 'PERFECT_DUELS', target: 3 },
  PRECISION_BRONZE: { label: 'Métronome', family: 'PRECISION', tier: 'BRONZE', metric: 'PERFECT_DUELS', target: 8 },
  PRECISION_ARGENT: {
    label: 'Machine à points',
    family: 'PRECISION',
    tier: 'ARGENT',
    metric: 'PERFECT_DUELS',
    target: 20,
  },
  PRECISION_OR: { label: 'Sans-faute absolu', family: 'PRECISION', tier: 'OR', metric: 'PERFECT_DUELS', target: 50 },
  PRECISION_PLATINE: {
    label: 'Précision chirurgicale',
    family: 'PRECISION',
    tier: 'PLATINE',
    metric: 'PERFECT_DUELS',
    target: 120,
  },
  PRECISION_EMERAUDE: {
    label: 'Impeccable',
    family: 'PRECISION',
    tier: 'EMERAUDE',
    metric: 'PERFECT_DUELS',
    target: 300,
  },
  PRECISION_DIAMANT: {
    label: 'Infaillible',
    family: 'PRECISION',
    tier: 'DIAMANT',
    metric: 'PERFECT_DUELS',
    target: 1_000,
  },
  SPEED_FER: { label: 'Prompt', family: 'SPEED', tier: 'FER', metric: 'FAST_ANSWERS', target: 15 },
  SPEED_BRONZE: { label: 'Doigt sur la gâchette', family: 'SPEED', tier: 'BRONZE', metric: 'FAST_ANSWERS', target: 40 },
  SPEED_ARGENT: { label: 'Rafale', family: 'SPEED', tier: 'ARGENT', metric: 'FAST_ANSWERS', target: 100 },
  SPEED_OR: { label: 'Réflexe absolu', family: 'SPEED', tier: 'OR', metric: 'FAST_ANSWERS', target: 250 },
  SPEED_PLATINE: { label: 'Foudre', family: 'SPEED', tier: 'PLATINE', metric: 'FAST_ANSWERS', target: 600 },
  SPEED_EMERAUDE: { label: 'Turbo', family: 'SPEED', tier: 'EMERAUDE', metric: 'FAST_ANSWERS', target: 1_500 },
  SPEED_DIAMANT: { label: 'Vitesse lumière', family: 'SPEED', tier: 'DIAMANT', metric: 'FAST_ANSWERS', target: 5_000 },
  VISION_FER: { label: 'Attentif', family: 'VISION', tier: 'FER', metric: 'IMAGE_CORRECT', target: 10 },
  VISION_BRONZE: { label: 'Observateur', family: 'VISION', tier: 'BRONZE', metric: 'IMAGE_CORRECT', target: 25 },
  VISION_ARGENT: { label: 'Œil de lynx', family: 'VISION', tier: 'ARGENT', metric: 'IMAGE_CORRECT', target: 60 },
  VISION_OR: { label: 'Vision absolue', family: 'VISION', tier: 'OR', metric: 'IMAGE_CORRECT', target: 150 },
  VISION_PLATINE: {
    label: 'Mémoire photographique',
    family: 'VISION',
    tier: 'PLATINE',
    metric: 'IMAGE_CORRECT',
    target: 400,
  },
  VISION_EMERAUDE: { label: 'Scanner', family: 'VISION', tier: 'EMERAUDE', metric: 'IMAGE_CORRECT', target: 1_000 },
  VISION_DIAMANT: { label: 'Omniscient', family: 'VISION', tier: 'DIAMANT', metric: 'IMAGE_CORRECT', target: 3_000 },
  SOCIAL_FER: { label: 'Sociable', family: 'SOCIAL', tier: 'FER', metric: 'FOLLOWERS_GAINED', target: 3 },
  SOCIAL_BRONZE: { label: 'Populaire', family: 'SOCIAL', tier: 'BRONZE', metric: 'FOLLOWERS_GAINED', target: 10 },
  SOCIAL_ARGENT: { label: 'Célébrité', family: 'SOCIAL', tier: 'ARGENT', metric: 'FOLLOWERS_GAINED', target: 30 },
  SOCIAL_OR: { label: 'Icône', family: 'SOCIAL', tier: 'OR', metric: 'FOLLOWERS_GAINED', target: 75 },
  SOCIAL_PLATINE: { label: 'Star', family: 'SOCIAL', tier: 'PLATINE', metric: 'FOLLOWERS_GAINED', target: 150 },
  SOCIAL_EMERAUDE: { label: 'Superstar', family: 'SOCIAL', tier: 'EMERAUDE', metric: 'FOLLOWERS_GAINED', target: 300 },
  SOCIAL_DIAMANT: { label: 'Monument', family: 'SOCIAL', tier: 'DIAMANT', metric: 'FOLLOWERS_GAINED', target: 600 },
  CHALLENGES_FER: { label: 'Opposant', family: 'CHALLENGES', tier: 'FER', metric: 'CHALLENGES_SENT', target: 2 },
  CHALLENGES_BRONZE: {
    label: 'Challenger',
    family: 'CHALLENGES',
    tier: 'BRONZE',
    metric: 'CHALLENGES_SENT',
    target: 5,
  },
  CHALLENGES_ARGENT: {
    label: 'Provocateur',
    family: 'CHALLENGES',
    tier: 'ARGENT',
    metric: 'CHALLENGES_SENT',
    target: 15,
  },
  CHALLENGES_OR: { label: 'Maître du défi', family: 'CHALLENGES', tier: 'OR', metric: 'CHALLENGES_SENT', target: 50 },
  CHALLENGES_PLATINE: {
    label: 'Agitateur',
    family: 'CHALLENGES',
    tier: 'PLATINE',
    metric: 'CHALLENGES_SENT',
    target: 100,
  },
  CHALLENGES_EMERAUDE: {
    label: 'Instigateur',
    family: 'CHALLENGES',
    tier: 'EMERAUDE',
    metric: 'CHALLENGES_SENT',
    target: 250,
  },
  CHALLENGES_DIAMANT: {
    label: 'Meneur de jeu',
    family: 'CHALLENGES',
    tier: 'DIAMANT',
    metric: 'CHALLENGES_SENT',
    target: 500,
  },
  EXPLORER_FER: { label: 'Explorateur', family: 'EXPLORATION', tier: 'FER', metric: 'DISTINCT_TOPICS', target: 3 },
  EXPLORER_BRONZE: { label: 'Curieux', family: 'EXPLORATION', tier: 'BRONZE', metric: 'DISTINCT_TOPICS', target: 8 },
  EXPLORER_ARGENT: {
    label: 'Touche-à-tout',
    family: 'EXPLORATION',
    tier: 'ARGENT',
    metric: 'DISTINCT_TOPICS',
    target: 15,
  },
  EXPLORER_OR: { label: 'Encyclopédie', family: 'EXPLORATION', tier: 'OR', metric: 'DISTINCT_TOPICS', target: 25 },
  EXPLORER_PLATINE: {
    label: 'Globe-trotteur',
    family: 'EXPLORATION',
    tier: 'PLATINE',
    metric: 'DISTINCT_TOPICS',
    target: 45,
  },
  EXPLORER_EMERAUDE: {
    label: 'Cartographe',
    family: 'EXPLORATION',
    tier: 'EMERAUDE',
    metric: 'DISTINCT_TOPICS',
    target: 75,
  },
  EXPLORER_DIAMANT: {
    label: 'Atlas vivant',
    family: 'EXPLORATION',
    tier: 'DIAMANT',
    metric: 'DISTINCT_TOPICS',
    target: 103,
  },
  COLLECTOR_FER: { label: 'Première pièce', family: 'COLLECTION', tier: 'FER', metric: 'EARNED_BADGES', target: 8 },
  COLLECTOR_BRONZE: {
    label: 'Collectionneur',
    family: 'COLLECTION',
    tier: 'BRONZE',
    metric: 'EARNED_BADGES',
    target: 20,
  },
  COLLECTOR_ARGENT: {
    label: 'Amateur éclairé',
    family: 'COLLECTION',
    tier: 'ARGENT',
    metric: 'EARNED_BADGES',
    target: 35,
  },
  COLLECTOR_OR: { label: 'Conservateur', family: 'COLLECTION', tier: 'OR', metric: 'EARNED_BADGES', target: 50 },
  COLLECTOR_PLATINE: {
    label: 'Musée vivant',
    family: 'COLLECTION',
    tier: 'PLATINE',
    metric: 'EARNED_BADGES',
    target: 65,
  },
  COLLECTOR_EMERAUDE: {
    label: 'Archiviste',
    family: 'COLLECTION',
    tier: 'EMERAUDE',
    metric: 'EARNED_BADGES',
    target: 78,
  },
  COLLECTOR_DIAMANT: {
    label: 'Légende du musée',
    family: 'COLLECTION',
    tier: 'DIAMANT',
    metric: 'EARNED_BADGES',
    target: 85,
  },
}

/** Le badge en bref (code, libellé, famille, palier) d'un code acquis. */
export const badgeViewOf = (code: BadgeCode): BadgeView => {
  const { label, family, tier } = BADGES[code]
  return { code, label, family, tier }
}
