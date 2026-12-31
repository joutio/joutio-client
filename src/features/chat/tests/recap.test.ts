import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/index.js'
import type { Translator } from '../../../core/i18n/translate.js'
import type { ResultScreen } from '../../game/types.js'
import { resultRecap } from '../domain/recap.js'

const t: Translator = (key, values) => translate('fr', key, values)

const screen = (patch: Partial<ResultScreen>) =>
  ({
    topic: { name: 'Miyazaki' },
    outcome: 'WIN',
    forfeiterId: null,
    me: { player: { playerId: 'me' } },
    myScore: 5,
    opponentScore: 3,
    ...patch,
  }) as ResultScreen

describe('resultRecap', () => {
  it("rappelle l'issue vue par le joueur, son abandon compris", () => {
    expect(resultRecap(screen({}), t)).toBe('Miyazaki · victoire 5 à 3')
    expect(resultRecap(screen({ outcome: 'LOSS' }), t)).toBe('Miyazaki · défaite 5 à 3')
    expect(resultRecap(screen({ outcome: 'LOSS', forfeiterId: 'me' }), t)).toBe('Miyazaki · abandon 5 à 3')
  })
})
