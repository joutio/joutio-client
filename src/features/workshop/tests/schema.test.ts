import { describe, expect, it } from 'vitest'
import { MAX_CLOSURE } from '../domain/limits.js'
import { closeTopicSchema } from '../schema.js'

describe('closeTopicSchema', () => {
  it('requires a reason of at most 500 characters, trimmed', () => {
    expect(closeTopicSchema.safeParse({ reason: '   ' }).success).toBe(false)
    expect(closeTopicSchema.parse({ reason: '  Contenu protégé.  ' })).toEqual({ reason: 'Contenu protégé.' })
    expect(closeTopicSchema.safeParse({ reason: 'a'.repeat(MAX_CLOSURE) }).success).toBe(true)
    expect(closeTopicSchema.safeParse({ reason: 'a'.repeat(MAX_CLOSURE + 1) }).success).toBe(false)
  })
})
