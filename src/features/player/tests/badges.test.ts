import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import { badgeFamiliesOf, badgeUnlockTextOf } from '../domain/badges.js'
import type { BadgeCollection, BadgeCollectionItem } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const badge = (
  code: BadgeCollectionItem['code'],
  tier: BadgeCollectionItem['tier'],
  target: number,
  progress: number,
) =>
  ({
    code,
    label: code,
    tier,
    metric: 'HUMAN_WINS',
    target,
    earned: progress >= target,
    progress,
    earnedAt: null,
  }) as BadgeCollectionItem

describe('badgeFamiliesOf', () => {
  it('résume une famille : paliers acquis, avancement et reste vers le suivant', () => {
    const collection: BadgeCollection = {
      earnedCount: 1,
      totalCount: 2,
      families: [
        { family: 'VICTORY', badges: [badge('WINNER_BRONZE', 'BRONZE', 5, 3), badge('WINNER_FER', 'FER', 1, 1)] },
        { family: 'SOCIAL', badges: [] },
      ],
    }

    const [victory, ...others] = badgeFamiliesOf(collection, t, 'fr')

    expect(others).toEqual([])
    expect(victory).toMatchObject({ family: 'VICTORY', earned: 1, progress: 60 })
    expect(victory?.rungs.map((rung) => rung.tier)).toEqual(['FER', 'BRONZE'])
    expect(victory?.remaining).toContain('2')
  })
})

describe('badgeUnlockTextOf', () => {
  it('traduit un exploit connu et nomme sa famille', () => {
    const text = badgeUnlockTextOf(
      { code: 'FIRST_WIN', label: 'Première victoire', family: 'EXPLOIT', tier: 'BRONZE' },
      t,
    )
    expect(text.name).toBe(t('badges.feat.FIRST_WIN'))
    expect(text.family).toBe(t('badges.family.EXPLOIT'))
  })
})
