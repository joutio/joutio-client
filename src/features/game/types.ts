import type { Schema } from '../../core/api/types.js'

/** Parties : défis, salons, recherche d'adversaire, duel et résultat ([parties](docs/api/parties.md)). */
export type ChallengesScreen = Schema<'ChallengesScreen'>
export type ChallengeItem = Schema<'ChallengeItem'>
export type AcceptedChallengeItem = Schema<'AcceptedChallengeItem'>
export type RoomItem = Schema<'RoomItem'>
export type RoomScreen = Schema<'RoomScreen'>
export type RoomState = Schema<'RoomState'>
export type RoomPlace = Schema<'RoomStatePlace'>
export type MatchmakingScreen = Schema<'MatchmakingScreen'>
export type MatchmakingState = Schema<'MatchmakingState'>
/** Les joueurs qui cherchent un adversaire, et l'un d'eux. */
export type SearchesScreen = Schema<'SearchesScreen'>
export type SearchItem = Schema<'SearchesScreenSearchItem'>
export type QuickMatchItem = Schema<'SearchesScreenQuickMatchItem'>
export type SeekerCard = Schema<'SeekerCard'>
export type DuelScreen = Schema<'DuelScreen'>
export type DuelState = Schema<'DuelState'>
export type DuelRound = Schema<'DuelRound'>
export type DuelPlayerCard = Schema<'DuelPlayerCard'>
export type QuestionView = Schema<'QuestionView'>
export type AnswerView = Schema<'AnswerView'>
export type ResultScreen = Schema<'ResultScreen'>
export type ReviewRound = Schema<'ReviewRound'>
export type MatchItem = Schema<'MatchItem'>

/** Niveau du robot d'un entraînement (`POST /api/rooms`, `type: BOT`). */
export type BotDifficulty = NonNullable<Schema<'CreateRoomRequest'>['difficulty']>
export const BOT_DIFFICULTIES = ['EASY', 'NORMAL', 'HARD'] as const satisfies readonly BotDifficulty[]

/** Un choix de réponse. */
export type QuestionChoice = Schema<'AnswerQuestionRequest'>['choice']

export const QUESTION_CHOICES = ['A', 'B', 'C', 'D'] as const satisfies readonly QuestionChoice[]

export const isQuestionChoice = (value: string): value is QuestionChoice =>
  (QUESTION_CHOICES as readonly string[]).includes(value)
