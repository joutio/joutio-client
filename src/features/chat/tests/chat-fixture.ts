import type { Chat } from '../types.js'

export const NOW = Date.parse('2026-12-31T10:00:00Z')

export const message = (messageId: string, authorId: string, seconds = 0): Chat['messages'][number] => ({
  messageId,
  authorId,
  emote: null,
  quickReply: 'HELLO',
  sentAt: new Date(NOW + seconds * 1000).toISOString(),
})

export const chatOf = (messages: Chat['messages'], patch: Partial<Chat> = {}): Chat => ({
  status: 'OPEN',
  unread: 0,
  messages,
  emotes: ['CLAP_EMOTE'],
  quickReplies: ['HELLO'],
  ...patch,
})
