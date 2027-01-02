import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import { alertText, presenceText, presentText, quickPlayLabel } from '../domain/quick-play.js'

const t: Translator = (key, values) => translate('fr', key, values)

describe("l'éclair et Jouer", () => {
  it('disent qui est là', () => {
    expect([0, 1, 5].map((count) => presentText(count, t))).toEqual([
      "Personne pour l'instant",
      '1 joueur est là',
      '5 joueurs sont là',
    ])
    expect(quickPlayLabel({ alerted: false, waiting: 0 }, t)).toBe('Jouer')
    expect(quickPlayLabel({ alerted: true, waiting: 3 }, t)).toBe(
      'Jouer, on te prévient de chaque joueur qui cherche, 3 joueurs sont là',
    )
  })

  it('disent ma présence et mon alerte, séparément', () => {
    expect(alertText({ alerted: true, alertDuration: 'ONE_HOUR' }, t)).toBe('Activé · 1 h')
    expect(presenceText({ visible: false, alerted: true, alertDuration: 'HALF_HOUR' }, t)).toBe(
      'Invisible · prévenu 30 min',
    )
    expect(presenceText({ visible: true, alerted: false, alertDuration: 'HALF_HOUR' }, t)).toBe(
      'Visible · sans notification',
    )
  })
})
