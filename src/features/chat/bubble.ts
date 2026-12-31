import { useState } from 'react'
import { lastMessageOf, type ChatMessage } from './domain/messages.js'
import type { Chat } from './types.js'

/**
 * La dernière parole, en bulle au-dessus de l'avatar de son auteur : celle de l'autre tant qu'elle n'est pas lue, même
 * reçue en l'absence du joueur ; la sienne si elle vient d'être dite. `active` : faux quand le chat est ouvert par-dessus ; il a
 * alors tout montré, et aucune bulle n'en revient.
 */
export function useChatBubble(
  chat: Chat | null,
  playerId: string,
  { active, serverNow }: { active: boolean; serverNow: () => number },
): ChatMessage | null {
  const [shown, setShown] = useState(() => ({ active, since: serverNow() }))
  if (shown.active !== active) setShown({ active, since: serverNow() })
  const last = chat && lastMessageOf(chat, playerId)
  if (!active || !chat || !last) return null
  return (last.from === 'opponent' ? chat.unread > 0 : last.sentAt >= shown.since) ? last : null
}
