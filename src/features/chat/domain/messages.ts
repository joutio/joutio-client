import { formatDate } from '../../../core/i18n/format.js'
import type { Translator } from '../../../core/i18n/translate.js'
import type { EmoteCode } from '../../player/domain/collection.js'
import type { NotificationItem } from '../../account/types.js'
import type { Chat, QuickReply } from '../types.js'

/** Deux messages plus éloignés montrent chacun leur heure. */
const PAUSE_MS = 5 * 60_000

/** Un message vu par un joueur ; `emote` ou `quickReply`. */
export interface ChatMessage {
  id: string
  from: 'me' | 'opponent'
  emote: EmoteCode | null
  quickReply: QuickReply | null
  /** Instant de l'envoi, en ms. */
  sentAt: number
}

const messageOf = (message: Chat['messages'][number], playerId: string): ChatMessage => ({
  id: message.messageId,
  from: message.authorId === playerId ? 'me' : 'opponent',
  emote: message.emote as EmoteCode | null,
  quickReply: message.quickReply,
  sentAt: Date.parse(message.sentAt),
})

export function lastMessageOf(chat: Chat, playerId: string): ChatMessage | null {
  const last = chat.messages.at(-1)
  return last ? messageOf(last, playerId) : null
}

/** Le fil, du plus ancien au plus récent ; `time` sous le dernier message et avant chaque pause. */
export function chatMessagesOf(chat: Chat, playerId: string, language: string) {
  const messages = chat.messages.map((message) => messageOf(message, playerId))
  return messages.map((message, index) => {
    const next = messages[index + 1]
    const pause = !next || next.sentAt - message.sentAt > PAUSE_MS
    return { ...message, time: pause ? formatDate(message.sentAt, language, { timeStyle: 'short' }) : null }
  })
}

/** Les emotes que le joueur peut envoyer, dans l'ordre du serveur. */
export const chatEmotesOf = (chat: Chat) => chat.emotes as readonly EmoteCode[]

export const quickReplyText = (reply: QuickReply, t: Translator) => t(`chat.reply.${reply}`)

/** Ce que dit un message, en texte : une emote par son nom. */
export const messageText = (
  { emote, quickReply }: Pick<NotificationItem | ChatMessage, 'emote' | 'quickReply'>,
  t: Translator,
) => (emote ? t(`collection.cosmetic.${emote}`) : quickReply ? quickReplyText(quickReply, t) : '')

/** L'emote reçue, en vignette de sa notification. */
export const notificationEmoteOf = ({ emote }: Pick<NotificationItem, 'emote'>) => emote as EmoteCode | null

/** Pourquoi le joueur ne peut rien envoyer ; `null` s'il le peut. */
export function chatNotice({ status }: Chat, opponent: string, t: Translator): string | null {
  switch (status) {
    case 'OPEN':
      return null
    case 'REPLY_AWAITED':
      return t('chat.replyAwaited', { name: opponent })
    case 'ENDED':
      return t('chat.ended')
  }
}

/** L'alerte qu'ouvre Interagir quand le joueur ne peut rien envoyer ; `null` s'il le peut. */
export function chatAlert(chat: Chat, opponent: string, t: Translator): { title: string; message?: string } | null {
  const notice = chatNotice(chat, opponent, t)
  if (notice === null) return null
  return chat.status === 'REPLY_AWAITED' ? { title: t('chat.replyAwaitedTitle'), message: notice } : { title: notice }
}
