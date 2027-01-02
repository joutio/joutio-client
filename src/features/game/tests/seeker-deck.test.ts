// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { searchRefusalOf, waitingPlayersOf, winRateOf, type WaitingPlayer } from '../domain/search.js'
import { useSeekerDeck } from '../seeker-deck.js'
import type { SearchesScreen } from '../types.js'

const NOW = Date.parse('2026-11-24T10:00:00Z')
const search = (key: string, seconds = 50) =>
  ({
    key,
    quickMatch: false,
    startedAt: new Date(NOW + (seconds - 60) * 1000).toISOString(),
    deadlineAt: new Date(NOW + seconds * 1000).toISOString(),
  }) as WaitingPlayer

/** Une partie rapide : sans échéance. */
const quickMatch = (key: string) => ({ key, quickMatch: true, startedAt: null, deadlineAt: null }) as WaitingPlayer

describe('useSeekerDeck', () => {
  const render = (initial: WaitingPlayer[], post: () => unknown = () => ({ roomId: 'r1' })) => {
    let searches = initial
    let present = true
    const http = fakeHttp({ post })
    const onFound = vi.fn()
    const onRefused = vi.fn()
    const view = renderWithJoutio(() => useSeekerDeck(searches, { present, onFound, onRefused }), { http })
    const deck = () => view.result.current
    return {
      http,
      onFound,
      onRefused,
      deck,
      ids: () => deck().cards.map((card) => card.player.key),
      serve: (next: WaitingPlayer[]) => {
        searches = next
        view.rerender()
      },
      show: (next: boolean) => {
        present = next
        view.rerender()
      },
      swipe: (direction: 'left' | 'right') => {
        act(() => deck().leave(direction))
        act(() => deck().onExited(deck().exit!))
      },
    }
  }

  it('garde la carte du dessus quand une recherche plus proche arrive', () => {
    const { ids, serve } = render([search('a'), search('b')])
    serve([search('c'), search('a'), search('b')])
    expect(ids()).toEqual(['a', 'c', 'b'])
  })

  it('efface sur place la carte du dessus quand sa recherche se termine, et retire les autres sans bruit', () => {
    const { deck, ids, serve } = render([search('a'), search('b'), search('c')])
    serve([search('c')])
    expect(ids()).toEqual(['a', 'c'])
    expect(deck().exit).toEqual({ key: 'a', direction: 'expired' })
    act(() => deck().onExited(deck().exit!))
    expect(ids()).toEqual(['c'])
    expect(deck().exit).toBeUndefined()
  })

  it("ne garde, au retour à l'écran, ni la carte d'un joueur parti ni un départ inachevé", () => {
    const { deck, ids, serve, show } = render([quickMatch('a')])
    act(() => deck().leave('right'))
    show(false)
    serve([])
    show(true)
    expect(ids()).toEqual([])
    expect(deck().exit).toBeUndefined()
    serve([quickMatch('b')])
    expect(ids()).toEqual(['b'])
  })

  it('garde une partie rapide, sans décompte', () => {
    const { deck, ids } = render([quickMatch('a'), search('b')])
    expect(ids()).toEqual(['a', 'b'])
    expect(deck().cards[0]?.secondsLeft).toBeNull()
  })

  it('une carte passée ne revient que si on la redemande', () => {
    const { deck, ids, swipe } = render([search('a'), search('b')])
    swipe('left')
    swipe('left')
    expect(ids()).toEqual([])
    expect(deck().waiting).toHaveLength(2)
    act(() => deck().review('b'))
    expect(ids()).toEqual(['b'])
    act(() => deck().review())
    expect(ids()).toEqual(['b', 'a'])
  })

  it('choisir une carte ouvre le salon', async () => {
    const { http, onFound, swipe } = render([search('a')])
    swipe('right')
    await waitFor(() => expect(onFound).toHaveBeenCalledWith('r1', expect.objectContaining({ key: 'a' })))
    expect(http.post.mock.calls[0]?.[0]).toBe('/api/matchmakings/a/room')
  })

  it('choisir une partie rapide la rejoint', async () => {
    const { http, onFound, swipe } = render([quickMatch('q')])
    swipe('right')
    await waitFor(() => expect(onFound).toHaveBeenCalledWith('r1', expect.objectContaining({ key: 'q' })))
    expect(http.post.mock.calls[0]?.[0]).toBe('/api/quick-matches/q/room')
  })

  it('un joueur déjà pris quitte la pile, une panne rend sa carte', async () => {
    let error: unknown = { type: 'urn:joutio:matchmaking:opponentAlreadyFound', statusCode: 409 }
    const { ids, deck, onRefused, swipe } = render([search('a'), search('b')], () => {
      throw error
    })
    swipe('right')
    await waitFor(() => expect(onRefused).toHaveBeenCalledOnce())
    expect(ids()).toEqual(['b'])
    error = { statusCode: 503 }
    swipe('right')
    await waitFor(() => expect(onRefused).toHaveBeenCalledTimes(2))
    await waitFor(() => expect(ids()).toEqual(['b']))
    expect(deck().waiting.map((card) => card.player.key)).toEqual(['b'])
  })
})

describe('recherches', () => {
  it('met d’abord ceux dont le temps est compté', () => {
    const screen = {
      searches: [{ matchmakingId: 'm' }],
      quickMatches: [{ quickMatchId: 'q' }],
    } as unknown as SearchesScreen
    expect(waitingPlayersOf(screen).map(({ key, quickMatch }) => [key, quickMatch])).toEqual([
      ['m', false],
      ['q', true],
    ])
  })

  it('compte la part de duels gagnés', () => {
    expect(winRateOf({ wins: 3, duels: 4 })).toBe(0.75)
    expect(winRateOf({ wins: 0, duels: 0 })).toBeNull()
  })

  it('distingue un joueur déjà pris, une recherche finie et une panne', () => {
    expect(searchRefusalOf('urn:joutio:matchmaking:opponentAlreadyFound')).toBe('TAKEN')
    expect(searchRefusalOf('urn:joutio:matchmaking:ended')).toBe('OVER')
    expect(searchRefusalOf('urn:joutio:quickMatch:alreadyJoined')).toBe('TAKEN')
    expect(searchRefusalOf('urn:joutio:quickMatch:unavailable')).toBe('OVER')
    expect(searchRefusalOf(undefined)).toBeNull()
  })
})
