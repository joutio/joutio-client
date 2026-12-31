import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import { badgeFamiliesOf, badgeNameOf, badgeUnlockTextOf } from '../domain/badges.js'
import type { BadgeCollection, BadgeCollectionItem } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const victory: BadgeCollectionItem = {
  code: 'WINNER',
  type: 'LADDER',
  family: 'VICTORY',
  metric: 'HUMAN_WINS',
  current: 3,
  tiers: [
    { tier: 'FER', target: 2, earnedAt: '2026-01-01T00:00:00Z' },
    { tier: 'BRONZE', target: 5, earnedAt: null },
    { tier: 'ARGENT', target: 15, earnedAt: null },
  ],
}
const lightning: BadgeCollectionItem = {
  code: 'LIGHTNING',
  type: 'FEAT',
  family: 'EXPLOIT',
  metric: 'ONE_SHOT',
  current: 0,
  tiers: [{ tier: 'ARGENT', target: 1, earnedAt: null }],
}
const collection: BadgeCollection = { earnedCount: 1, totalCount: 4, badges: [victory, lightning] }

describe('badgeFamiliesOf', () => {
  it('résume une échelle : paliers acquis, avancement et reste vers le suivant', () => {
    const [ladder] = badgeFamiliesOf(collection, t, 'fr')

    expect(ladder).toMatchObject({ family: 'VICTORY', earned: 1, progress: 60, remaining: 'Encore 2 victoires' })
    expect(ladder?.rungs.map((rung) => rung.status)).toEqual([t('badges.earned'), '3 / 5', '—'])
    expect(ladder?.rungs.map((rung) => rung.title)).toEqual([undefined, undefined, undefined])
    expect(ladder?.feats).toBeUndefined()
  })

  it('accorde l’unité d’un palier à un seul', () => {
    const [ladder] = badgeFamiliesOf(
      { ...collection, badges: [{ ...victory, tiers: [{ tier: 'FER', target: 1, earnedAt: null }] }] },
      t,
      'fr',
    )

    expect(ladder?.rungs[0]?.rule).toBe('1 victoire')
  })

  it('nomme chaque exploit et dit son critère', () => {
    const [, feats] = badgeFamiliesOf(collection, t, 'fr')

    expect(feats?.feats).toEqual([{ tier: 'ARGENT', earned: false }])
    expect(feats?.rungs[0]).toMatchObject({
      title: 'Éclair',
      rule: t('badges.featRule.LIGHTNING'),
      status: '—',
    })
    expect(feats?.remaining).toBeUndefined()
  })
})

describe('badgeNameOf', () => {
  it('ajoute le palier au nom d’une échelle, pas à un exploit, dans la langue lue', () => {
    expect(badgeNameOf({ code: 'DUELIST', type: 'LADDER', tier: 'BRONZE' }, t)).toBe('Duelliste · Bronze')
    expect(badgeNameOf({ code: 'DUELIST', type: 'LADDER', tier: 'BRONZE' }, (key) => translate('en', key))).toBe(
      'Duelist · Bronze',
    )
    expect(badgeNameOf({ code: 'LIGHTNING', type: 'FEAT', tier: 'ARGENT' }, t)).toBe('Éclair')
  })
})

describe('badgeUnlockTextOf', () => {
  it('dit le critère atteint et le palier suivant', () => {
    const text = badgeUnlockTextOf(
      {
        code: 'DUELIST',
        type: 'LADDER',
        family: 'VOLUME',
        tier: 'FER',
        metric: 'HUMAN_DUELS',
        target: 1,
        next: { tier: 'BRONZE', target: 5 },
        cosmetics: [],
      },
      t,
      'fr',
    )
    expect(text.text).toBe(t('badges.criterionOne.HUMAN_DUELS', { count: '1' }))
    expect(text.next).toBe('BRONZE')
    expect(text.nextRule).toBe(t('badges.nextRule', { count: '5', unit: t('badges.unitLong.HUMAN_DUELS') }))
  })

  it('dit le critère d’un exploit et nomme sa famille', () => {
    const text = badgeUnlockTextOf(
      {
        code: 'FIRST_WIN',
        type: 'FEAT',
        family: 'EXPLOIT',
        tier: 'BRONZE',
        metric: 'ONE_SHOT',
        target: 1,
        next: null,
        cosmetics: [],
      },
      t,
      'fr',
    )
    expect(text).toMatchObject({
      name: t('badges.name.FIRST_WIN'),
      family: t('badges.family.EXPLOIT'),
      text: t('badges.featRule.FIRST_WIN'),
    })
  })
})
