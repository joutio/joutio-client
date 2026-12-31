// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ROOM_START_MS } from '../domain/constants.js'
import { useRoomStart } from '../room-start.js'
import type { RoomScreen } from '../types.js'

const NOW = Date.parse('2026-12-31T10:00:00Z')
const at = (ms: number) => new Date(NOW + ms).toISOString()

const room = (
  startsAt: string | null,
  origin: RoomScreen['origin'] = 'CHALLENGE',
  status: RoomScreen['state']['status'] = 'WAITING_PLAYERS',
) => ({
  origin,
  state: { status, startsAt, expiresAt: at(86_400_000), places: [], gameId: null, failureReason: null },
})

describe('useRoomStart', () => {
  const render = (initial: ReturnType<typeof room>) => {
    let now = NOW
    const view = renderHook((props: ReturnType<typeof room>) => useRoomStart(props, { serverNow: () => now }), {
      initialProps: initial,
    })
    return { ...view, wait: (ms: number) => (now += ms) }
  }

  it("attend la fin de l'arrivée, puis court jusqu'à l'heure du serveur", () => {
    const { result, rerender, wait } = render(room(null))
    expect(result.current).toMatchObject({ starting: false, running: false })
    rerender(room(at(4000)))
    expect(result.current).toMatchObject({ starting: true, running: false, countdown: ROOM_START_MS })
    wait(1200)
    act(() => result.current.onReady())
    expect(result.current).toMatchObject({ starting: true, running: true, countdown: 2800 })
  })

  it('court aussitôt quand le départ était déjà annoncé', () => {
    expect(render(room(at(1500))).result.current).toMatchObject({ starting: true, running: true, countdown: 1500 })
  })

  it("s'arrête au départ d'un joueur, et repart entier à son retour", () => {
    const { result, rerender } = render(room(at(2000)))
    rerender(room(null))
    expect(result.current).toMatchObject({ starting: false, running: false })
    rerender(room(at(9000)))
    expect(result.current).toMatchObject({ starting: true, running: false, countdown: ROOM_START_MS })
  })

  it("n'annonce rien contre le bot, après un appariement, ni une fois le salon fini", () => {
    for (const other of [room(at(0), 'BOT'), room(at(0), 'MATCHMAKING'), room(at(0), 'CHALLENGE', 'CANCELLED')])
      expect(render(other).result.current.starting).toBe(false)
  })
})
