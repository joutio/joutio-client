import { describe, expect, it } from 'vitest'
import { titleLabel } from '../domain/title.js'

describe('titleLabel', () => {
  it('prend le titre saisi par le sujet', () => {
    expect(titleLabel({ tier: 'OR', topicName: 'Cinéma', custom: ' Cinéphile ' }, 'fr')).toBe('Cinéphile')
  })

  it('compose palier et sujet dans la langue du lecteur', () => {
    expect(titleLabel({ tier: 'OR', topicName: 'Cinéma' }, 'fr')).toBe('Or · Cinéma')
    expect(titleLabel({ tier: 'OR', topicName: 'Movies' }, 'en')).toBe('Gold · Movies')
  })

  it("le palier seul quand le sujet n'existe plus", () => {
    expect(titleLabel({ tier: 'DIAMANT', topicName: null }, 'fr')).toBe('Diamant')
  })
})
