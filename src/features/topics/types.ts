import type { Schema } from '../../core/api/types.js'

/** Sujets : catalogue, fiche d'un sujet, classements ([écrans](docs/api/ecrans.md#sujets)). */
export type TopicItem = Schema<'TopicItem'>
export type TopicCategory = TopicItem['category']
export type TopicsScreen = Schema<'TopicsScreen'>
/** Un sujet dans l'onglet du staff ([administration](docs/api/admin.md#écrans-des-apps)). */
export type StaffTopicItem = Schema<'StaffTopicItem'>
export type TopicScreen = Schema<'TopicScreen'>
export type TopicTitleItem = Schema<'TopicTitleItem'>
export type MasteryItem = Schema<'MasteryItem'>
export type MasteryTier = MasteryItem['tier']
export type LeaderboardScreen = Schema<'LeaderboardScreen'>
export type LeaderboardRowItem = Schema<'LeaderboardRowItem'>

/** Paliers de maîtrise, du premier au dernier (`MasteryTier` de progression). */
export const MASTERY_TIERS = [
  'FER',
  'BRONZE',
  'ARGENT',
  'OR',
  'PLATINE',
  'EMERAUDE',
  'DIAMANT',
] as const satisfies readonly MasteryTier[]
