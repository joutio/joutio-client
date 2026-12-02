import { describe, expect, it } from 'vitest'
import { pickForYou } from '../domain/for-you.js'
import type { TopicCardView } from '../../topics/types.js'

const card = (topicId: string, category: string) => ({ topicId, category }) as unknown as TopicCardView
const ids = (cards: TopicCardView[]) => cards.map((item) => item.topicId)

describe('pickForYou', () => {
  it('takes one topic per universe first, in interest order, then the rest in order', () => {
    const cards = [
      card('h1', 'HISTORY'),
      card('h2', 'HISTORY'),
      card('s1', 'SCIENCE'),
      card('m1', 'MOVIES'),
      card('s2', 'SCIENCE'),
    ]
    expect(ids(pickForYou(cards))).toEqual(['h1', 's1', 'm1', 'h2', 's2'])
  })

  it('stops at the limit', () => {
    const cards = [card('h1', 'HISTORY'), card('h2', 'HISTORY'), card('s1', 'SCIENCE')]
    expect(ids(pickForYou(cards, 2))).toEqual(['h1', 's1'])
  })
})
