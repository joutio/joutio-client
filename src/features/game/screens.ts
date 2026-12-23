import { useEffect } from 'react'
import { useChannelState } from '../../core/channel/use-channel-state.js'
import { useSubscription } from '../../core/realtime/use-subscription.js'
import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'
import { roomRefusalOf, type RoomRefusal } from './domain/room-refusal.js'
import type { AcceptedChallengeItem, ChallengeItem, RoomEntryRefusal } from './types.js'

/**
 * Défis ([écrans](docs/api/ecrans.md#défis--get-apiscreenschallengespagesize)) : reçus en pages, le reste dans la
 * première ; relu sur `CHALLENGES` et `ROOMS`.
 */
export const useChallengesScreen = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useScreenPages(
    '/api/screens/challenges',
    {},
    { triggers: ['CHALLENGES', 'ROOMS'], enabled, pageOf: (screen) => screen.received },
  )

/**
 * Un défi que le joueur vient d'accepter, suivi dans `accepted` de l'écran Défis (même lecture) jusqu'à son salon
 * ([défis](docs/api/parties.md#défis)) : `ACCEPTED`, puis `ROOM_OPENED` avec son `roomId`, ou `FAILED`. `null` : rien
 * à suivre, rien n'est lu.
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

/**
 * L'aperçu d'un salon avant d'y entrer (lien partagé) : l'écran seul, sans son canal, donc sans présence. Tout joueur
 * connecté le lit.
 */
export const useRoomPreview = (roomId: string) =>
  useScreen('/api/screens/rooms/{roomId}', { path: { roomId } }, { triggers: [] })

/**
 * Un salon : l'écran, puis son état poussé sur le canal `/user/queue/rooms/{roomId}`, dont l'abonnement vaut présence
 * (le joueur est dans le salon tant que l'écran est monté). Un joueur nouveau dans l'état fait relire l'écran.
 */
export function useRoomScreen(roomId: string) {
  const screen = useRoomPreview(roomId)
  const state = useChannelState(`/user/queue/rooms/${roomId}`, screen.data?.state)
  const unknownPlayer = state?.places.some(
    (place) => !screen.data?.players.some((card) => card.player.playerId === place.playerId),
  )
  const { refetch } = screen
  useEffect(() => {
    if (unknownPlayer) void refetch()
  }, [unknownPlayer, refetch])
  return { ...screen, data: screen.data && state ? { ...screen.data, state } : screen.data }
}

/**
 * Une recherche d'adversaire : l'écran, puis son état poussé sur `/user/queue/matchmakings/{matchmakingId}` ; quitter
 * l'écran annule la recherche. L'adversaire trouvé fait relire l'écran.
 */
export function useMatchmakingScreen(matchmakingId: string) {
  const screen = useScreen('/api/screens/matchmakings/{matchmakingId}', { path: { matchmakingId } }, { triggers: [] })
  const state = useChannelState(`/user/queue/matchmakings/${matchmakingId}`, screen.data?.state)
  const unknownOpponent = state?.opponentId != null && screen.data?.opponent?.player.playerId !== state.opponentId
  const { refetch } = screen
  useEffect(() => {
    if (unknownOpponent) void refetch()
  }, [unknownOpponent, refetch])
  return { ...screen, data: screen.data && state ? { ...screen.data, state } : screen.data }
}

/** L'arène : l'écran, puis l'état du duel poussé sur `/user/queue/games/{gameId}`, masqué selon le lecteur. */
export function useDuelScreen(gameId: string) {
  const screen = useScreen(
    '/api/screens/games/{gameId}',
    { path: { gameId } },
    { triggers: [{ type: 'GAMES', id: gameId }] },
  )
  const state = useChannelState(`/user/queue/games/${gameId}`, screen.data?.state)
  return { ...screen, data: screen.data && state ? { ...screen.data, state } : screen.data }
}

/** Le résultat d'une partie, relu à chaque part comptée de ce qu'elle a rapporté (`GAME_REWARD`). */
export const useResultScreen = (gameId: string) =>
  useScreen(
    '/api/screens/games/{gameId}/result',
    { path: { gameId } },
    {
      triggers: [
        { type: 'GAMES', id: gameId },
        { type: 'GAME_REWARD', id: gameId },
      ],
    },
  )

const parseRefusal = (body: string): RoomEntryRefusal | undefined => {
  try {
    const value = JSON.parse(body) as Partial<RoomEntryRefusal> | null
    return typeof value?.roomId === 'string' && value.problem ? (value as RoomEntryRefusal) : undefined
  } catch {
    return undefined
  }
}

/**
 * Refus d'entrée dans le salon `roomId` (`/user/queue/room-presence`) : salle pleine, joueur non invité, salle
 * disparue, ou indisponible.
 */
export function useRoomRefusal(roomId: string, onRefusal: (refusal: RoomRefusal) => void) {
  useSubscription('/user/queue/room-presence', parseRefusal, (event) => {
    if (event.roomId === roomId) onRefusal(roomRefusalOf(event.problem.type))
  })
}
