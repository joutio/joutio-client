import type { Translator } from '../../../core/i18n/translate.js'
import type { ResultScreen, RoomScreen } from '../../game/types.js'

/** Rappel de la partie en tête du fil, avant qu'elle parte : « Films de Miyazaki · avant la partie ». */
export const roomRecap = ({ topic }: Pick<RoomScreen, 'topic'>, t: Translator) =>
  t('chat.roomRecap', { topic: topic.name })

/** Puis à son résultat : « Films de Miyazaki · victoire 5 à 3 ». */
export function resultRecap(
  screen: Pick<ResultScreen, 'topic' | 'outcome' | 'forfeiterId' | 'me' | 'myScore' | 'opponentScore'>,
  t: Translator,
) {
  const { topic, outcome, forfeiterId, me, myScore, opponentScore } = screen
  const label =
    forfeiterId === me.player.playerId
      ? 'result.forfeit'
      : outcome === 'WIN'
        ? 'result.win'
        : outcome === 'LOSS'
          ? 'result.loss'
          : 'result.draw'
  return t('result.chatRecap', { topic: topic.name, outcome: t(label), mine: myScore, theirs: opponentScore })
}
