import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { useAction } from '../../core/action/use-action.js'
import { SEARCHES } from '../../core/feed/signals.js'
import { duelStateKey, newestState } from '../../core/realtime/duel-state.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'
import type { ApiParams } from '../../core/api/types.js'
import type { AcceptedChallengeItem, ChallengeItem, DuelState } from './types.js'

export type ChallengeSort = NonNullable<NonNullable<ApiParams<'get', '/api/screens/challenges'>['query']>['sort']>

/**
 * Défis ([écrans](docs/api/ecrans.md#défis--get-apiscreenschallengessortpagesize)) : reçus en pages, selon `sort`, le reste dans
 * la première ; relu sur `CHALLENGES` et `ROOMS`.
 */
export const useChallengesScreen = ({
  sort = 'EXPIRY',
  size,
  enabled = true,
}: { sort?: ChallengeSort; /** Défis reçus par page, 20 par défaut. */ size?: number; enabled?: boolean } = {}) =>
  useScreenPages(
    '/api/screens/challenges',
    { query: { sort, ...(size && { size }) } },
    { triggers: ['CHALLENGES', 'ROOMS'], enabled, pageOf: (screen) => screen.received },
  )

/**
 * Un défi que le joueur vient d'accepter, suivi dans `accepted` de l'écran Défis (même lecture) jusqu'à son salon
 * ([défis](docs/api/parties.md#défis)) : `ROOM_OPENED`, avec son `roomId`. `null` : rien à suivre, rien n'est lu.
 */
export function useAcceptedChallenge(challengeId: string | null): AcceptedChallengeItem | undefined {
  const screen = useChallengesScreen({ enabled: challengeId !== null })
  return screen.data?.pages[0]?.accepted.find((challenge) => challenge.challengeId === challengeId)
}

/**
 * Un défi que le joueur vient de lancer, suivi dans `sent` de l'écran Défis tant qu'il attend sa réponse ; accepté, il
 * passe dans `accepted` (`useAcceptedChallenge`). `null` : rien à suivre, rien n'est lu.
 */
export function useSentChallenge(challengeId: string | null): ChallengeItem | undefined {
  const screen = useChallengesScreen({ enabled: challengeId !== null })
  return screen.data?.pages[0]?.sent.find((challenge) => challenge.challengeId === challengeId)
}

/** Un salon, relu à chaque changement et à chaque message. Le lire n'y fait pas entrer (`useRoomPresence`). */
export const useRoomScreen = (roomId: string) =>
  useScreen(
    '/api/screens/rooms/{roomId}',
    { path: { roomId } },
    {
      triggers: [
        { type: 'ROOMS', id: roomId },
        { type: 'CHATS', id: roomId },
      ],
    },
  )

/** Ceux qui cherchent un adversaire, et des sujets à lancer ; relu dès qu'une recherche commence ou se termine. */
export const useSearchesScreen = () => useScreen('/api/screens/searches', {}, { triggers: [SEARCHES] })

/** Une recherche d'adversaire, relue à chaque changement. Quitter l'écran avant son issue l'annule. */
export function useMatchmakingScreen(matchmakingId: string) {
  const screen = useScreen(
    '/api/screens/matchmakings/{matchmakingId}',
    { path: { matchmakingId } },
    { triggers: [{ type: 'MATCHMAKINGS', id: matchmakingId }] },
  )
  const { mutate: cancel } = useAction('delete', '/api/matchmakings/{matchmakingId}', { immediate: true })
  const searching = useRef(false)
  useEffect(() => {
    const status = screen.data?.state.status
    searching.current = status === 'PREPARING' || status === 'SEARCHING'
  })
  useEffect(
    () => () => {
      if (searching.current) cancel({ path: { matchmakingId } })
    },
    [cancel, matchmakingId],
  )
  return screen
}

const pushedOnly = () => Promise.reject<DuelState>(new Error('duel state is only pushed by the realtime feed'))

/**
 * L'arène : l'écran, puis chaque état du duel dès qu'il est poussé, masqué selon le lecteur. `null` : partie pas encore
 * connue, rien n'est lu.
 */
export function useDuelScreen(gameId: string | null) {
  const id = gameId ?? ''
  const screen = useScreen(
    '/api/screens/games/{gameId}',
    { path: { gameId: id } },
    { triggers: [{ type: 'GAMES', id }], enabled: gameId !== null },
  )
  // Jamais lu par requête : le fil l'écrit. La `queryFn` existe pour TanStack, qui refuse une requête qui n'en a pas.
  const { data: pushed } = useQuery<DuelState>({ queryKey: duelStateKey(id), queryFn: pushedOnly, enabled: false })
  const state = newestState(screen.data?.state, pushed)
  return { ...screen, data: screen.data && state && { ...screen.data, state } }
}

/**
 * Le résultat d'une partie, relu quand elle est comptée (`GAME_GAINS`), quand l'adversaire y entre ou en sort (`GAMES`)
 * et à chaque message (`CHATS`).
 * Le lire n'y fait pas entrer (`useResultPresence`).
 */
export const useResultScreen = (gameId: string) =>
  useScreen(
    '/api/screens/games/{gameId}/result',
    { path: { gameId } },
    {
      triggers: [
        { type: 'GAMES', id: gameId },
        { type: 'GAME_GAINS', id: gameId },
        { type: 'CHATS', id: gameId },
      ],
    },
  )
