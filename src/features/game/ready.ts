import { useEffect, useState } from 'react'
import { useReadyForGame } from './actions.js'
import type { DuelScreen } from './types.js'

export interface DuelReadyOptions {
  /** Le face-à-face est en place (son animation d'entrée est finie). */
  inPlace: boolean
  /** Charge une image dans le cache de la plateforme ; une référence stable. Un échec ne retient pas la partie. */
  loadImage: (url: string) => Promise<unknown>
}

/**
 * Dit au serveur que le joueur peut jouer, une fois le face-à-face en place, le duel lu et la première image chargée : la
 * manche 1 prend son heure quand les deux joueurs l'ont dit. Rend `true` quand le serveur l'a reçu.
 */
export function useDuelReady(duel: DuelScreen | undefined, { inPlace, loadImage }: DuelReadyOptions): boolean {
  const image = duel?.questionImageUrls[0]
  const [loaded, setLoaded] = useState<string | null>(null)
  useEffect(() => {
    if (image === undefined) return
    const done = () => setLoaded(image)
    void loadImage(image).then(done, done)
  }, [image, loadImage])

  const gameId = duel?.gameId
  const state = duel?.state
  const awaited = state !== undefined && state.status === 'IN_PROGRESS' && !state.ready && state.rounds.every((round) => round.introAt == null)
  const due = inPlace && awaited && (image === undefined || loaded === image)
  const { mutate, isSuccess } = useReadyForGame()
  useEffect(() => {
    if (due && gameId !== undefined) mutate({ path: { gameId } })
  }, [due, gameId, mutate])

  return isSuccess || state?.ready === true
}
