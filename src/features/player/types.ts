import type { Schema } from '../../core/api/types.js'

/** Joueur : profil, édition, avatar, série, parties, titres, fiche d'un joueur, social, recherche ([écrans](docs/api/ecrans.md#joueur)). */
export type PlayerCard = Schema<'PlayerCard'>
export type PlayerAvatar = Schema<'PlayerAvatar'>
export type AvatarStyle = PlayerAvatar['style']
export type PlayerRowItem = Schema<'PlayerRowItem'>
export type Presence = PlayerRowItem['presence']
export type ProfileScreen = Schema<'ProfileScreen'>
export type ProfileEditScreen = Schema<'ProfileEditScreen'>
export type PlayedTopicItem = Schema<'PlayedTopicItem'>
export type StreakScreen = Schema<'StreakScreen'>
export type ActivityDay = Schema<'ActivityDay'>
export type CollectionScreen = Schema<'CollectionScreen'>
export type ArticleItem = Schema<'ArticleItem'>
export type AvatarScreen = Schema<'AvatarScreen'>
export type PlayerLocker = Schema<'PlayerLocker'>
export type StyleAccess = Schema<'LockerStylesStyleAccess'>
export type HistoryScreen = Schema<'HistoryScreen'>
export type TitlesScreen = Schema<'TitlesScreen'>
export type TitleItem = Schema<'TitleItem'>
export type EquippedTitleItem = Schema<'EquippedTitleItem'>
export type PlayerScreen = Schema<'PlayerScreen'>
export type HeadToHead = Schema<'HeadToHead'>
export type SocialScreen = Schema<'SocialScreen'>
export type SearchScreen = Schema<'SearchScreen'>
export type BadgeCollection = Schema<'BadgeCollection'>
export type BadgeCollectionItem = Schema<'BadgeCollectionItem'>
export type BadgeFamily = Schema<'BadgeCollectionItem'>['family']
export type BadgeItem = Schema<'BadgeItem'>
export type PseudonymAvailability = Schema<'PseudonymAvailability'>
