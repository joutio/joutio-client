import { useEffect, useRef, useState } from 'react'
import { useAction } from '../../core/action/use-action.js'
import type { Schema } from '../../core/api/types.js'
import { useConnectionStatus } from '../../core/realtime/use-connection-status.js'
import { useJoutio } from '../../core/runtime/context.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useQuickMatch } from './quick-match.js'

declare function setTimeout(callback: () => void, ms: number): unknown
declare function clearTimeout(timer: unknown): void

/** Sans aucun geste pendant ce temps, le joueur n'est plus là : personne ne choisit quelqu'un qui n'est plus devant l'écran. */
export const QUICK_MATCH_IDLE_MS = 120_000

/** Entrer et sortir partent l'un après l'autre : sortir juste après être entré ne se croise pas. */
const IN_TURN = { immediate: true, scope: { id: 'quick-match' } } as const

/** L'adversaire qui a choisi le joueur, et leur salon. */
export interface QuickMatchFound {
  roomId: string
  topic: Schema<'TopicItem'> | null
  opponent: Schema<'DuelPlayerCard'>
}

export interface QuickMatchPresenceOptions {
  /** L'écran montre les joueurs ; faux pendant qu'un adversaire trouvé l'occupe. */
  present: boolean
  /** Hook stable de la plateforme : prévient à chaque geste du joueur, rend de quoi arrêter. */
  onTouch: (listener: () => void) => () => void
  /** Un autre joueur l'a choisi, ou une recherche l'a rencontré. */
  onFound: (found: QuickMatchFound) => void
}

/** Vrai après `QUICK_MATCH_IDLE_MS` sans un geste, jusqu'au suivant. */
function useIdle(watching: boolean, onTouch: QuickMatchPresenceOptions['onTouch']) {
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
 * La présence du joueur dans Jouer, montée par cet écran seul : les autres peuvent le choisir tant que l'écran est visible, connecté, et qu'il
 * est devant. Il le redit à chaque connexion, car le serveur l'a oublié avec son dernier appareil, et quand il se rend de nouveau visible.
 */
export function useQuickMatchPresence({ present, onTouch, onFound }: QuickMatchPresenceOptions) {
  const { useScreenVisible } = useJoutio()
  const watching = useScreenVisible() && present
  const here = !useIdle(watching, onTouch) && watching
  const online = useConnectionStatus() === 'online'
  const { mutate: enter, data: entered } = useAction('put', '/api/me/quick-match', IN_TURN)
  const { mutate: leave } = useAction('delete', '/api/me/quick-match', IN_TURN)

  const mine = useQuickMatch()
  const hidden = mine?.visible === false
  useEffect(() => {
    if (here && online && !hidden) enter()
  }, [enter, here, hidden, online])
  useEffect(() => {
    if (here) return () => leave()
  }, [here, leave])

  // Un adversaire peut arriver avant que la coque montre la partie rapide.
  const served = mine?.quickMatchId
  const quickMatchId = served ?? entered?.quickMatchId ?? null
  const followed = quickMatchId ?? ''
  const { data: quickMatch } = useScreen(
    '/api/screens/quick-matches/{quickMatchId}',
    { path: { quickMatchId: followed } },
    { triggers: [{ type: 'QUICK_MATCHES', id: followed }], enabled: here && quickMatchId !== null },
  )
  const announced = useRef<string>(undefined)
  useEffect(() => {
    if (!here || !quickMatch?.roomId || !quickMatch.opponent || announced.current === quickMatch.quickMatchId) return
    announced.current = quickMatch.quickMatchId
    onFound({ roomId: quickMatch.roomId, topic: quickMatch.topic, opponent: quickMatch.opponent })
  }, [here, onFound, quickMatch])
}
