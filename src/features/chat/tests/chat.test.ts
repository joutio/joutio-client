// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useRealtime } from '../../../core/realtime/use-realtime.js'
import { fakeHttp, fakeRealtime, fakeVisibility, renderWithJoutio } from '../../../testing/joutio.js'
import { useResultScreen, useRoomScreen } from '../../game/screens.js'
import { useReadChat, useSendMessage } from '../actions.js'
import { useChatBubble } from '../bubble.js'
import type { Chat, ChatPlace } from '../types.js'
import { chatOf, message, NOW } from './chat-fixture.js'

describe('useSendMessage', () => {
  it.each<[ChatPlace, string]>([
    [{ roomId: 'r1' }, '/api/rooms/r1/chat/messages'],
    [{ gameId: 'g1' }, '/api/games/g1/chat/messages'],
  ])("envoie à l'écran qui montre le fil", async (place, path) => {
    const http = fakeHttp()
    const { result } = renderWithJoutio(() => useSendMessage(place), { http })
    act(() => result.current.send({ emote: 'CLAP_EMOTE' }))
    await waitFor(() => expect(http.post).toHaveBeenCalledTimes(1))
    expect(http.post.mock.calls[0]).toEqual([
      path,
      expect.objectContaining({ body: { emote: 'CLAP_EMOTE', quickReply: null } }),
    ])
  })

  it('rend le refus du serveur', async () => {
    const http = fakeHttp({
      post: () => {
        throw { type: 'urn:joutio:chat:replyAwaited', statusCode: 409 }
      },
    })
    const onError = vi.fn()
    const { result } = renderWithJoutio(() => useSendMessage({ roomId: 'r1' }), { http })
    act(() => result.current.send({ quickReply: 'HELLO' }, { onError }))
    await waitFor(() => expect(onError).toHaveBeenCalled())
  })
})

describe('useReadChat', () => {
  it("lit ce qui arrive tant que l'écran est visible, et attend son retour sinon", async () => {
    const http = fakeHttp()
    const visibility = fakeVisibility(false)
    let chat = chatOf([message('m1', 'opponent')], { unread: 1 })
    const { rerender } = renderWithJoutio(() => useReadChat({ gameId: 'g1' }, chat), {
      http,
      visibility,
    })
    expect(http.put).not.toHaveBeenCalled()
    act(() => visibility.set(true))
    await waitFor(() => expect(http.put).toHaveBeenCalledTimes(1))
    expect(http.put.mock.calls[0]?.[0]).toBe('/api/games/g1/chat/read')
    chat = chatOf(chat.messages)
    rerender()
    expect(http.put).toHaveBeenCalledTimes(1)
  })
})

describe('useChatBubble', () => {
  const render = (initial: Chat, active = true) => {
    let now = NOW
    const view = renderHook(
      (props: { chat: Chat; active: boolean }) =>
        useChatBubble(props.chat, 'me', { active: props.active, serverNow: () => now }),
      { initialProps: { chat: initial, active } },
    )
    return { ...view, wait: (seconds: number) => (now += seconds * 1000) }
  }

  it("montre au retour du joueur ce qu'il a manqué, jusqu'à ce que ce soit lu", () => {
    const missed = [message('m1', 'opponent', -3600)]
    const { result, rerender } = render(chatOf(missed, { unread: 1 }))
    expect(result.current?.id).toBe('m1')
    rerender({ chat: chatOf(missed), active: true })
    expect(result.current).toBeNull()
  })

  it('ne montre que la dernière parole, celle du joueur si elle vient de partir', () => {
    const received = message('m1', 'opponent', -10)
    const { result, rerender } = render(chatOf([received], { unread: 1 }))
    rerender({ chat: chatOf([received, message('m2', 'me', 5)], { unread: 1 }), active: true })
    expect(result.current).toMatchObject({ id: 'm2', from: 'me' })
  })

  it("ne ressort pas un ancien message du joueur, ni ce qu'il a écrit dans le chat", () => {
    const old = message('m1', 'me', -60)
    const { result, rerender, wait } = render(chatOf([old]))
    expect(result.current).toBeNull()
    rerender({ chat: chatOf([old]), active: false })
    const written = chatOf([old, message('m2', 'me', 5)])
    rerender({ chat: written, active: false })
    wait(10)
    rerender({ chat: written, active: true })
    expect(result.current).toBeNull()
  })
})

describe('les écrans du fil', () => {
  it.each([
    ['le salon', () => useRoomScreen('p1')],
    ['le résultat', () => useResultScreen('p1')],
  ])('%s se relit sur un message, pas sur celui d’un autre fil', async (_, useScreen) => {
    const http = fakeHttp({ get: () => ({ chat: null }) })
    const fake = fakeRealtime()
    const { result } = renderWithJoutio(
      () => {
        useRealtime()
        return useScreen()
      },
      { http, realtime: fake.realtime },
    )
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    const reads = http.get.mock.calls.length
    act(() => fake.push('feed', { type: 'CHATS', ids: ['autre'] }))
    expect(http.get).toHaveBeenCalledTimes(reads)
    act(() => fake.push('feed', { type: 'CHATS', ids: ['p1'] }))
    await waitFor(() => expect(http.get).toHaveBeenCalledTimes(reads + 1))
  })
})
