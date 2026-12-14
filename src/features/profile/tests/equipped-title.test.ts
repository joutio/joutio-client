import { describe, expect, it } from 'vitest'
import { equippedTopicTitle } from '../domain/equipped-title.js'
import { equippedTitleOf, titleKeyOf } from '../domain/profile-resource.js'

describe('equippedTitleOf', () => {
  it('reads the persisted key topicId:TIER, including colons in the topic id', () => {
    expect(equippedTitleOf('histoire:OR')).toEqual({ topicId: 'histoire', tier: 'OR' })
    expect(equippedTitleOf('topic:with:colon:PLATINE')).toEqual({ topicId: 'topic:with:colon', tier: 'PLATINE' })
    expect(titleKeyOf(equippedTitleOf('histoire:OR'))).toBe('histoire:OR')
  })

  it('rejects missing or malformed keys', () => {
    expect(equippedTitleOf(null)).toBeNull()
    expect(equippedTitleOf('')).toBeNull()
    expect(equippedTitleOf('histoire')).toBeNull()
    expect(equippedTitleOf(':OR')).toBeNull()
    expect(equippedTitleOf('histoire:')).toBeNull()
    expect(equippedTitleOf('histoire:INCONNU')).toBeNull()
  })
})

describe('equippedTopicTitle', () => {
  const topic = {
    names: { fr: 'Histoire', en: 'History' },
    titles: { fr: { OR: "Maréchal d'Empire" } },
  }

  it('returns null when no title is worn', () => {
    expect(equippedTopicTitle(null, topic, 'fr')).toBeNull()
  })

  it('resolves the custom title in the reader language, with a French fallback', () => {
    expect(equippedTopicTitle({ topicId: 'histoire', tier: 'OR' }, topic, 'en')).toEqual({
      topicId: 'histoire',
      tier: 'OR',
      label: "Maréchal d'Empire",
    })
    expect(
      equippedTopicTitle({ topicId: 'histoire', tier: 'OR' }, { ...topic, titles: { en: { OR: 'Field Marshal' } } }, 'en'),
    ).toEqual({ topicId: 'histoire', tier: 'OR', label: 'Field Marshal' })
  })

  it('falls back to the translated tier and topic name, or the tier alone without the topic', () => {
    expect(equippedTopicTitle({ topicId: 'histoire', tier: 'DIAMANT' }, topic, 'en')?.label).toBe('Diamond · History')
    expect(equippedTopicTitle({ topicId: 'histoire', tier: 'DIAMANT' }, undefined, 'en')?.label).toBe('Diamond')
  })
})
