import { describe, expect, it } from 'vitest'
import { NO_STAFF_TOPIC_FILTER, staffTopicFilterCount, staffTopicQuery } from '../domain/staff.js'

describe('filtres du staff', () => {
  it('demandent au départ le catalogue des joueurs, et ne comptent rien', () => {
    expect(staffTopicQuery(NO_STAFF_TOPIC_FILTER)).toEqual({ status: 'PUBLISHED' })
    expect(staffTopicFilterCount(NO_STAFF_TOPIC_FILTER)).toBe(0)
  })

  it('se cumulent, chacun compté', () => {
    const filter = { todo: true, reported: true, official: true, state: 'all' } as const
    expect(staffTopicQuery(filter)).toEqual({ todo: true, reported: true, official: true })
    expect(staffTopicFilterCount(filter)).toBe(4)
  })

  it('séparent les brouillons des sujets fermés', () => {
    expect(staffTopicQuery({ ...NO_STAFF_TOPIC_FILTER, state: 'drafts' })).toEqual({ status: 'DRAFT', closed: false })
    expect(staffTopicQuery({ ...NO_STAFF_TOPIC_FILTER, state: 'closed' })).toEqual({ closed: true })
  })
})
