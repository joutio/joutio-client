import type { Schema } from '../../core/api/types.js'

/** Le fil de deux joueurs, du salon au résultat ([chat](docs/api/parties.md#chat)). */
export type Chat = Schema<'ChatItem'>
export type ChatStatus = Chat['status']
export type QuickReply = Chat['quickReplies'][number]

/** Ce qu'un joueur envoie : une emote ou une réponse rapide, jamais un texte. */
export type MessageContent = { emote: Chat['emotes'][number] } | { quickReply: QuickReply }

/** L'écran qui montre le fil : le salon, puis le résultat de la partie. */
export type ChatPlace = { roomId: string } | { gameId: string }
