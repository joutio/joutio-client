import { useCallback, useEffect, useState } from 'react'
import type { ApiError } from '../../core/types/common.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useChooseSearch } from './actions.js'
import { searchSecondsLeftOf } from './domain/search.js'
import type { SearchItem } from './types.js'

// La lib compile sans DOM : ces deux minuteurs existent sur chaque plateforme.
declare function setInterval(callback: () => void, ms: number): unknown
declare function clearInterval(timer: unknown): void

/** Une carte quitte la pile : passée, jouée, ou son temps est écoulé. */
export interface SeekerExit {
  key: string
  direction: 'left' | 'right' | 'expired'
}

export interface SeekerCardState {
  search: SearchItem
  secondsLeft: number
}

export interface SeekerDeckOptions {
  /** Le salon ouvert avec le joueur choisi. */
  onFound: (roomId: string, search: SearchItem) => void
  /** Le choix a échoué ; `searchRefusalOf` dit si la recherche était prise ou finie. */
  onRefused: (error: ApiError, search: SearchItem) => void
}

const without = (ids: ReadonlySet<string>, id: string) => new Set([...ids].filter((it) => it !== id))

/**
 * La pile des joueurs qui cherchent. La carte du dessus ne change jamais sous les yeux du joueur : une recherche plus proche
 * arrive dessous, et une recherche finie s'efface sur place ; celles de dessous quittent la pile sans qu'on les ait vues.
 */
export function useSeekerDeck(searches: readonly SearchItem[], { onFound, onRefused }: SeekerDeckOptions) {
  const { clock } = useJoutio()
  const choice = useChooseSearch()
  const [now, setNow] = useState(clock)
  const [shown, setShown] = useState<SearchItem | null>(null)
  const [passed, setPassed] = useState<ReadonlySet<string>>(new Set())
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set())
  const [exit, setExit] = useState<SeekerExit>()

  const running = searches.length > 0 || shown !== null
  useEffect(() => {
    if (!running) return
    setNow(clock())
    const timer = setInterval(() => setNow(clock()), 1000)
    return () => clearInterval(timer)
  }, [clock, running])

  const secondsLeft = (search: SearchItem) => searchSecondsLeftOf(search, now) ?? 0
  const open = searches.filter((search) => !chosen.has(search.matchmakingId) && secondsLeft(search) > 0)
  const waiting = open.filter(
    (search) => !passed.has(search.matchmakingId) && search.matchmakingId !== shown?.matchmakingId,
  )
  const top = shown ?? waiting[0] ?? null
  if (top !== shown) setShown(top)

  const over = top !== null && !open.some((search) => search.matchmakingId === top.matchmakingId)
  if (over && !exit) setExit({ key: top.matchmakingId, direction: 'expired' })

  const { mutate, isPending } = choice
  const onExited = useCallback(
    ({ key, direction }: SeekerExit) => {
      setExit(undefined)
      setShown(null)
      if (direction === 'left') setPassed((ids) => new Set([...ids, key]))
      if (direction !== 'right' || shown?.matchmakingId !== key) return
      setChosen((ids) => new Set([...ids, key]))
      mutate(
        { path: { matchmakingId: key } },
        {
          onSuccess: ({ roomId }) => onFound(roomId, shown),
          onError: (error) => {
            // Seul un refus du serveur retire la carte : sans réponse, le joueur cherche peut-être encore.
            if (error.statusCode === undefined || error.statusCode >= 500) setChosen((ids) => without(ids, key))
            onRefused(error, shown)
          },
        },
      )
    },
    [mutate, onFound, onRefused, shown],
  )

  const state = (search: SearchItem): SeekerCardState => ({ search, secondsLeft: secondsLeft(search) })
  return {
    /** La pile, carte du dessus en tête. */
    cards: (top ? [top, ...waiting] : []).map(state),
    /** Tous ceux qui cherchent encore, cartes passées comprises. */
    searching: open.map(state),
    exit,
    /** Le choix est parti, sa réponse n'est pas arrivée. */
    choosing: isPending,
    leave: (direction: 'left' | 'right') => {
      if (top && !exit) setExit({ key: top.matchmakingId, direction })
    },
    onRelease: setExit,
    onExited,
    /** Remettre une carte passée dans la pile, ou toutes. */
    review: (matchmakingId?: string) => setPassed((ids) => (matchmakingId ? without(ids, matchmakingId) : new Set())),
  }
}
