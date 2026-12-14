import { describe, expect, it } from 'vitest'
import { customTitle, titleLabel, topicName } from '../domain/topic-title.js'

describe('topic-title', () => {
  const source = {
    names: { fr: 'Histoire', en: 'History' },
    titles: { fr: { OR: 'Connétable', FER: 'Écuyer' }, en: { OR: 'Constable' } },
  }

  it('names a topic in the reader language, then French, then English, then the first filled name', () => {
    expect(topicName(source.names, 'en')).toBe('History')
    expect(topicName({ fr: 'Histoire' }, 'en')).toBe('Histoire')
    expect(topicName({ en: 'History' }, 'fr')).toBe('History')
    expect(topicName({ de: 'Geschichte' }, 'fr')).toBe('Geschichte')
    expect(topicName({}, 'en')).toBe('')
    expect(topicName(undefined, 'fr')).toBe('')
  })

  it('picks the custom title in the reader language, then French, ignoring blank labels', () => {
    expect(customTitle(source.titles, 'OR', 'en')).toBe('Constable')
    expect(customTitle(source.titles, 'FER', 'en')).toBe('Écuyer')
    expect(customTitle({ fr: { OR: '  ' } }, 'OR', 'fr')).toBeNull()
    expect(customTitle(null, 'OR', 'fr')).toBeNull()
  })

  it('falls back to the translated "<tier> · <topic>", or the tier alone without a topic', () => {
    expect(titleLabel(source, 'OR', 'en')).toBe('Constable')
    expect(titleLabel(source, 'DIAMANT', 'en')).toBe('Diamond · History')
    expect(titleLabel(source, 'DIAMANT', 'fr')).toBe('Diamant · Histoire')
    expect(titleLabel(null, 'EMERAUDE', 'fr')).toBe('Émeraude')
    expect(titleLabel(null, 'EMERAUDE', 'en')).toBe('Emerald')
  })
})
