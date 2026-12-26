import { describe, expect, it } from 'vitest'
import { premiumOfferOf, quotaProblemOf, quotaRefusalOf } from '../domain/premium.js'

const refusal = (type: string, limit: number, premiumLimit: number) => ({
  message: 'quota',
  type,
  context: { limit, premiumLimit },
})

describe("offre Premium d'un refus de plafond", () => {
  it("chiffre l'accroche avec les plafonds du refus", () => {
    expect(premiumOfferOf(refusal('urn:joutio:challenge:quotaExceeded', 5, 20))).toEqual({
      reason: 'quota',
      limit: 5,
      premiumLimit: 20,
    })
    expect(premiumOfferOf(refusal('urn:joutio:topic:overQuota', 1, 10))?.reason).toBe('frozen')
    expect(premiumOfferOf(refusal('urn:joutio:question:quotaExceeded', 30, 150))?.reason).toBe('questions')
  })

  it('propose Premium au plafond de brouillons gratuit, pas au plafond Premium', () => {
    expect(premiumOfferOf(refusal('urn:joutio:topic:draftQuotaExceeded', 3, 20))?.reason).toBe('drafts')
    expect(premiumOfferOf(refusal('urn:joutio:topic:draftQuotaExceeded', 20, 20))).toBeNull()
  })

  it('ne propose rien quand Premium ne monte pas le plafond', () => {
    expect(premiumOfferOf(refusal('urn:joutio:room:quotaExceeded', 5, 5))).toBeNull()
    expect(premiumOfferOf(refusal('urn:joutio:challenge:quotaExceeded', 20, 20))).toBeNull()
  })

  it('lit le plafond du joueur, même sans offre Premium', () => {
    expect(quotaRefusalOf(refusal('urn:joutio:challenge:quotaExceeded', 20, 20))).toEqual({
      problem: 'challenges',
      limit: 20,
    })
    expect(quotaRefusalOf({ message: 'x', type: 'urn:joutio:topic:closed', context: { limit: 1 } })).toBeNull()
  })

  it('ignore une autre erreur', () => {
    expect(quotaProblemOf({ message: 'x', type: 'urn:joutio:topic:closed' })).toBeNull()
    expect(premiumOfferOf({ message: 'x', type: 'urn:joutio:topic:closed', context: { limit: 1 } })).toBeNull()
    expect(premiumOfferOf(null)).toBeNull()
  })
})
