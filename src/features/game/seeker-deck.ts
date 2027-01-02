import { useCallback, useEffect, useState } from 'react'
import type { ApiError } from '../../core/types/common.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useChooseSearch, useJoinQuickMatch } from './actions.js'
import { searchSecondsLeftOf, type WaitingPlayer } from './domain/search.js'

// La lib compile sans DOM : ces deux minuteurs existent sur chaque plateforme.
declare function setInterval(callback: () => void, ms: number): unknown
declare function clearInterval(timer: unknown): void

/** Une carte quitte la pile : passée, jouée, ou son temps est écoulé. */
export interface SeekerExit {
  key: string
  direction: 'left' | 'right' | 'expired'
}

export interface SeekerCardState {
  player: WaitingPlayer
  /** `null` : partie rapide, sans échéance. */
  secondsLeft: number | null
}

export interface SeekerDeckOptions {
  /** La pile est à l'écran ; faux pendant qu'un adversaire trouvé l'occupe. */
  present?: boolean
  /** Le salon ouvert avec le joueur choisi. */
  onFound: (roomId: string, player: WaitingPlayer) => void
  /** Le choix a échoué ; `searchRefusalOf` dit si le joueur était pris ou n'attendait plus. */
  onRefused: (error: ApiError, player: WaitingPlayer) => void
}

const without = (ids: ReadonlySet<string>, id: string) => new Set([...ids].filter((it) => it !== id))

/**
 * La pile des joueurs qui attendent un adversaire (`waitingPlayersOf`). La carte du dessus ne change jamais sous les yeux du joueur : une recherche plus proche
 * arrive dessous, et une recherche finie s'efface sur place ; celles de dessous quittent la pile sans qu'on les ait vues. Hors de l'écran, aucune carte n'est posée :
 * un départ qu'aucune animation ne finirait bloquerait la pile au retour.
 */
export function useSeekerDeck(
  players: readonly WaitingPlayer[],
  { present = true, onFound, onRefused }: SeekerDeckOptions,
) {
  const { clock } = useJoutio()
  const search = useChooseSearch()
  const quickMatch = useJoinQuickMatch()
  const [now, setNow] = useState(clock)
  const [shown, setShown] = useState<WaitingPlayer | null>(null)
  const [passed, setPassed] = useState<ReadonlySet<string>>(new Set())
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set())
  const [exit, setExit] = useState<SeekerExit>()

  const running = players.length > 0 || shown !== null
  useEffect(() => {
    if (!running) return
    setNow(clock())
    const timer = setInterval(() => setNow(clock()), 1000)
    return () => clearInterval(timer)
  }, [clock, running])

  const secondsLeft = (player: WaitingPlayer) => searchSecondsLeftOf(player, now)
  const open = players.filter((player) => !chosen.has(player.key) && secondsLeft(player) !== 0)
  const waiting = open.filter(({ key }) => !passed.has(key) && key !== shown?.key)
  const top = present ? (shown ?? waiting[0] ?? null) : null
  if (top !== shown) setShown(top)
  if (!present && exit) setExit(undefined)

  const over = top !== null && !open.some(({ key }) => key === top.key)
  if (over && !exit) setExit({ key: top.key, direction: 'expired' })

  const { mutate: choose } = search
  const { mutate: join } = quickMatch
  const onExited = useCallback(
    ({ key, direction }: SeekerExit) => {
      setExit(undefined)
      setShown(null)
      if (direction === 'left') setPassed((ids) => new Set([...ids, key]))
      if (direction !== 'right' || shown?.key !== key) return
      setChosen((ids) => new Set([...ids, key]))
      const answer = {
        onSuccess: ({ roomId }: { roomId: string }) => onFound(roomId, shown),
        onError: (error: ApiError) => {
          // Seul un refus du serveur retire la carte : sans réponse, le joueur cherche peut-être encore.
          if (error.statusCode === undefined || error.statusCode >= 500) setChosen((ids) => without(ids, key))
          onRefused(error, shown)
        },
      }
      if (shown.quickMatch) join({ path: { quickMatchId: key } }, answer)
      else choose({ path: { matchmakingId: key } }, answer)
    },
    [choose, join, onFound, onRefused, shown],
  )

  const state = (player: WaitingPlayer): SeekerCardState => ({ player, secondsLeft: secondsLeft(player) })
  return {
    /** La pile, carte du dessus en tête. */
    cards: (top ? [top, ...waiting] : []).map(state),
    /** Tous ceux qui attendent encore, cartes passées comprises. */
    waiting: open.map(state),
    exit,
    /** Le choix est parti, sa réponse n'est pas arrivée. */
    choosing: search.isPending || quickMatch.isPending,
    leave: (direction: 'left' | 'right') => {
      if (top && !exit) setExit({ key: top.key, direction })
    },
    onRelease: setExit,
    onExited,
    /** Remettre une carte passée dans la pile, ou toutes. */
    review: (key?: string) => setPassed((ids) => (key ? without(ids, key) : new Set())),
  }
}
