import { describe, expect, it } from 'vitest'
import { birthDateRequired, rewardEntriesOf, termsUpToDate } from '../domain/account-resource.js'

describe('account rules', () => {
  const policy = { birthDateRequiredSince: '2026-06-01T00:00:00Z', termsVersion: '2026-11-15' }

  it('asks the birth date of an account created since it is required', () => {
    expect(birthDateRequired({ birthDate: null, createdAt: '2026-07-01T00:00:00Z' }, policy)).toBe(true)
    expect(birthDateRequired({ birthDate: null, createdAt: '2026-05-01T00:00:00Z' }, policy)).toBe(false)
    expect(birthDateRequired({ birthDate: '2000-01-01', createdAt: '2026-07-01T00:00:00Z' }, policy)).toBe(false)
  })

  it('compares the accepted terms with the version in force', () => {
    expect(termsUpToDate({ termsVersion: '2026-11-15' }, policy)).toBe(true)
    expect(termsUpToDate({ termsVersion: null }, policy)).toBe(false)
    expect(termsUpToDate({ termsVersion: null }, { ...policy, termsVersion: null })).toBe(true)
  })
})

describe('rewardEntriesOf', () => {
  it('lists the whole catalog with the badge that unlocks each reward', () => {
    expect(rewardEntriesOf(null)).toEqual([
      {
        code: 'MICAH_AVATAR',
        unlocked: false,
        unlockedAt: null,
        badgeCode: 'ASSIDUITY_BRONZE',
        badgeLabel: expect.any(String),
        target: 7,
      },
    ])
  })
})
