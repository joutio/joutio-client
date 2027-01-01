import { useEffect, useRef, useState } from 'react'
import type { Schema } from '../../core/api/types.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useBecomeAvailable, useQuickMatch } from './quick-match.js'

declare function setTimeout(callback: () => void, ms: number): unknown
declare function clearTimeout(timer: unknown): void

/** Sans aucun geste pendant ce temps, le joueur est absent : personne ne choisit quelqu'un qui n'est plus devant l'écran. */
export const QUICK_MATCH_IDLE_MS = 120_000

type Availability = NonNullable<Schema<'ShellScreenOwnQuickMatch'>['availability']>

/** L'adversaire qui a rejoint la partie rapide, et leur salon. */
export interface QuickMatchFound {
  roomId: string
  topic: Schema<'TopicItem'> | null
  opponent: Schema<'DuelPlayerCard'>
}

export interface QuickMatchHostOptions {
  /** La partie rendue par `useOpenQuickMatch` : un adversaire peut arriver avant que la coque la montre. */
  opened: string | null
  /** Le joueur joue, cherche ou écrit : il ne peut pas être choisi. */
  busy: boolean
  /** Hook stable de la plateforme : prévient à chaque geste du joueur, rend de quoi arrêter. */
  onTouch: (listener: () => void) => () => void
  /** Un autre joueur l'a choisi, ou une recherche l'a rencontré. */
  onFound: (found: QuickMatchFound) => void
}

/** Vrai après `QUICK_MATCH_IDLE_MS` sans un geste, jusqu'au suivant. */
function useIdle(watching: boolean, onTouch: QuickMatchHostOptions['onTouch']) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (!watching) return
    const expire = () => setIdle(true)
    let timer = setTimeout(expire, QUICK_MATCH_IDLE_MS)
    const stop = onTouch(() => {
      setIdle(false)
      clearTimeout(timer)
      timer = setTimeout(expire, QUICK_MATCH_IDLE_MS)
    })
    return () => {
      clearTimeout(timer)
      stop()
      setIdle(false)
    }
  }, [onTouch, watching])
  return idle
}

/**
 * La partie rapide, suivie dans toute l'app et montée une fois : elle dit si le joueur est présent, occupé ou absent, et le prévient de son
 * adversaire où qu'il soit. Quitter l'app ne la ferme pas.
 */
export function useQuickMatchHost({ opened, busy, onTouch, onFound }: QuickMatchHostOptions) {
  const { useAppVisible } = useJoutio()
  const visible = useAppVisible()
  const mine = useQuickMatch()
  const quickMatchId = mine?.quickMatchId ?? opened
  const served = mine?.availability ?? null
  const { mutate: become } = useBecomeAvailable()
  const idle = useIdle(served !== null && visible && !busy, onTouch)
  const availability: Availability = !visible ? 'AWAY' : busy ? 'BUSY' : idle ? 'AWAY' : 'PRESENT'

  // Chaque appareil ne dit que ce qui change chez lui : un autre peut être occupé quand celui-ci ne l'est pas. Seule exception, le
  // serveur le croit absent (connexion perdue, app rouverte) alors qu'il est là.
  const told = useRef<Availability>(undefined)
  useEffect(() => {
    if (served === null) {
      told.current = undefined
      return
    }
    const known = told.current === availability
    told.current = availability
    if (served === availability || (known && !(availability === 'PRESENT' && served === 'AWAY'))) return
    become({ body: { availability } })
  }, [availability, become, served])

  const followed = quickMatchId ?? ''
  const { data: quickMatch } = useScreen(
    '/api/screens/quick-matches/{quickMatchId}',
    { path: { quickMatchId: followed } },
    { triggers: [{ type: 'QUICK_MATCHES', id: followed }], enabled: quickMatchId !== null, scope: 'app' },
  )
  const announced = useRef<string>(undefined)
  useEffect(() => {
    if (!quickMatch?.roomId || !quickMatch.opponent || announced.current === quickMatch.quickMatchId) return
    announced.current = quickMatch.quickMatchId
    onFound({ roomId: quickMatch.roomId, topic: quickMatch.topic, opponent: quickMatch.opponent })
  }, [onFound, quickMatch])
}
