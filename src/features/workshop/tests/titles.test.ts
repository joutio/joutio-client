import { describe, expect, it } from 'vitest'
import {
  changedTitleLanguages,
  customizedTierCount,
  tierTitlesOf,
  titlesDraft,
  tooLongTitle,
} from '../domain/titles.js'

describe('titres par palier', () => {
  const saved = { fr: { OR: 'Érudit' }, en: {} }

  it('compte les paliers personnalisés, toutes langues', () => {
    expect(customizedTierCount({ fr: { OR: 'Érudit' }, en: { OR: 'Scholar', FER: 'Novice' } })).toBe(2)
  })

  it("envoie les titres d'une langue taillés, sans les vides", () => {
    const draft = titlesDraft(saved)
    draft.fr.FER = '  Apprenti '
    expect(tierTitlesOf(draft, 'fr')).toEqual({ FER: 'Apprenti', OR: 'Érudit' })
    expect(tierTitlesOf(draft, 'en')).toEqual({})
  })

  it('ne renvoie que les langues changées', () => {
    const draft = titlesDraft(saved)
    expect(changedTitleLanguages(saved, draft)).toEqual([])
    draft.en.DIAMANT = 'Legend'
    expect(changedTitleLanguages(saved, draft)).toEqual(['en'])
  })

  it('signale le premier titre trop long', () => {
    const draft = titlesDraft(saved)
    draft.en.ARGENT = 'x'.repeat(41)
    expect(tooLongTitle(draft)).toEqual({ language: 'en', tier: 'ARGENT' })
  })
})
