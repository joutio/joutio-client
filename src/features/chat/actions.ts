import { useCallback, useEffect } from 'react'
import { useAction } from '../../core/action/use-action.js'
import { useVisible } from '../../core/screen/use-screen.js'
import type { ApiError } from '../../core/types/common.js'
import type { Chat, ChatPlace, MessageContent } from './types.js'

/**
 * Envoyer un message ; il apparaît quand l'écran se relit, sur `CHATS`. Sans durée minimale : une conversation n'attend pas.
 */
export function useSendMessage(place: ChatPlace) {
  const room = useAction('post', '/api/rooms/{roomId}/chat/messages', { immediate: true })
  const game = useAction('post', '/api/games/{gameId}/chat/messages', { immediate: true })
  return {
    sending: room.isPending || game.isPending,
    send: (content: MessageContent, callbacks?: { onError?: (error: ApiError) => void }) => {
      const body = { emote: null, quickReply: null, ...content }
      return 'roomId' in place
        ? room.mutate({ path: { roomId: place.roomId }, body }, callbacks)
        : game.mutate({ path: { gameId: place.gameId }, body }, callbacks)
    },
  }
}

/** Le fil est sous les yeux du joueur : ce qui arrive est lu, sur tous ses appareils. À monter par l'écran du chat. */
export function useReadChat(place: ChatPlace, chat: Chat | null | undefined) {
  const { mutate: readRoom } = useAction('put', '/api/rooms/{roomId}/chat/read', { immediate: true })
  const { mutate: readGame } = useAction('put', '/api/games/{gameId}/chat/read', { immediate: true })
  const visible = useVisible()
  const roomId = 'roomId' in place ? place.roomId : null
  const gameId = 'gameId' in place ? place.gameId : null
  const read = useCallback(() => {
    if (roomId !== null) readRoom({ path: { roomId } })
    if (gameId !== null) readGame({ path: { gameId } })
  }, [roomId, gameId, readRoom, readGame])
  const unread = chat?.unread ?? 0
  useEffect(() => {
    if (visible && unread > 0) read()
  }, [visible, unread, read])
}
