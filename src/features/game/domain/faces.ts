import type { DuelScreen, RoomScreen } from '../types.js'

/** Ce qu'un face-à-face montre : les deux joueurs, leurs titres, le sujet. */
export type DuelSides = Pick<DuelScreen, 'me' | 'opponent' | 'topic' | 'botDifficulty' | 'myTitle' | 'opponentTitle'>

/** Le face-à-face d'un salon dont la partie n'existe pas encore : sans titres ; `null` sans les deux joueurs. */
export function duelSidesOf(room: RoomScreen, playerId: string): DuelSides | null {
  const me = room.players.find((card) => card.player.playerId === playerId)
  const opponent = room.players.find((card) => card.player.playerId !== playerId)
  if (!me || !opponent) return null
  return { me, opponent, topic: room.topic, botDifficulty: room.botDifficulty, myTitle: null, opponentTitle: null }
}
