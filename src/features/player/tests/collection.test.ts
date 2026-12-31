import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import {
  acquisitionDay,
  cosmeticOf,
  cosmeticTypesOf,
  filteredCollection,
  cosmeticLookOf,
  traitCosmeticOf,
  type CosmeticSummary,
} from '../domain/collection.js'
import type { CosmeticItem } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const micah: CosmeticItem = {
  code: 'MICAH_AVATAR',
  type: 'AVATAR_STYLE',
  avatarStyle: 'MICAH',
  avatarTrait: null,
  acquiredAt: null,
  unlocks: [
    {
      type: 'BADGE',
      condition: {
        code: 'ASSIDUITY',
        type: 'LADDER',
        family: 'ASSIDUITY',
        tier: 'BRONZE',
        metric: 'DAILY_STREAK',
        target: 7,
        progress: 3,
      },
    },
    { type: 'PREMIUM', condition: null },
  ],
  usable: false,
}

describe('cosmeticOf', () => {
  it('dit comment gagner un article et où en est le joueur', () => {
    const cosmetic = cosmeticOf(micah, t, 'fr')

    expect(cosmetic).toMatchObject({ title: 'Micah', emote: null, earned: false, usable: false })
    expect(cosmetic.badge).toMatchObject({
      name: 'Badge Assidu · Bronze',
      criterion: "7 jours de jeu d'affilée.",
      count: '3 / 7',
      progress: 43,
    })
  })

  it('montre le jour du gain une fois gagné', () => {
    const cosmetic = cosmeticOf({ ...micah, usable: true, acquiredAt: '2026-10-23T12:00:00Z' }, t, 'fr')

    expect(cosmetic).toMatchObject({ earned: true, usable: true })
    expect(acquisitionDay(cosmetic.acquiredAt!, 'fr')).toBe('23 oct.')
  })

  it('distingue un article prêté par Premium d’un article gagné', () => {
    const cosmetic = cosmeticOf({ ...micah, usable: true }, t, 'fr')

    expect(cosmetic).toMatchObject({ earned: false, usable: true })
  })
})

describe('emotes', () => {
  it('se reconnaissent à leur code', () => {
    const crown: CosmeticItem = { ...micah, code: 'CROWN_EMOTE', type: 'EMOTE', avatarStyle: null }

    expect(cosmeticOf(crown, t, 'fr')).toMatchObject({ title: 'La couronne', kind: 'Emote', emote: 'CROWN_EMOTE' })
  })
})

describe('traits d’avatar', () => {
  const round = { style: 'MICAH', trait: 'glasses', value: 'round' } as const
  const glasses: CosmeticItem = {
    ...micah,
    code: 'MICAH_ROUND_GLASSES_TRAIT',
    type: 'AVATAR_TRAIT',
    avatarStyle: null,
    avatarTrait: round,
  }

  it('disent le style où ils se portent', () => {
    expect(cosmeticLookOf(glasses, t)).toEqual({
      code: 'MICAH_ROUND_GLASSES_TRAIT',
      type: 'AVATAR_TRAIT',
      title: 'Lunettes rondes',
      kind: "Trait d'avatar",
      announcement: "Nouveau trait d'avatar",
      use: "Un détail pour ton avatar Micah, à choisir dans l'éditeur.",
      avatarStyle: null,
      avatarTrait: round,
      emote: null,
    })
  })

  it('se retrouvent par la valeur qu’ils ouvrent, dans leur style seulement', () => {
    const articles = [micah, glasses].map((item) => cosmeticOf(item, t, 'fr'))

    expect(traitCosmeticOf(articles, round)?.title).toBe('Lunettes rondes')
    expect(traitCosmeticOf(articles, { ...round, value: 'none' })).toBeUndefined()
    expect(traitCosmeticOf(articles, { ...round, style: 'LORELEI' })).toBeUndefined()
  })
})

describe('Premium', () => {
  const noteOf = (item: Partial<CosmeticItem>) => cosmeticOf({ ...micah, ...item }, t, 'fr').premiumNote

  it('est une autre façon d’utiliser un article qui se gagne', () => {
    expect(noteOf({})).toBe('Aussi inclus dans Premium.')
    expect(noteOf({ usable: true })).toBe('Inclus dans Premium. Gagne-le pour le garder.')
    expect(noteOf({ usable: true, acquiredAt: '2026-10-23T12:00:00Z' })).toBeUndefined()
    expect(noteOf({ unlocks: micah.unlocks.slice(0, 1) })).toBeUndefined()
  })

  it('est la seule façon d’utiliser un article qu’aucun badge ne donne', () => {
    const lorelei: CosmeticItem = {
      ...micah,
      code: 'LORELEI_AVATAR',
      avatarStyle: 'LORELEI',
      unlocks: micah.unlocks.slice(1),
    }

    expect(cosmeticOf(lorelei, t, 'fr')).toMatchObject({ title: 'Lorelei', premiumNote: 'Inclus dans Premium.' })
    expect(cosmeticOf(lorelei, t, 'fr').badge).toBeUndefined()
    expect(cosmeticOf({ ...lorelei, usable: true }, t, 'fr').premiumNote).toBe('Inclus dans Premium.')
  })
})

describe('cosmeticTypesOf', () => {
  it('ne propose que les sortes présentes, dans leur ordre', () => {
    const style = cosmeticOf(micah, t, 'fr')
    const emote: CosmeticSummary = { ...style, type: 'EMOTE' }

    expect(cosmeticTypesOf([style])).toEqual(['AVATAR_STYLE'])
    expect(cosmeticTypesOf([emote, style])).toEqual(['AVATAR_STYLE', 'EMOTE'])
  })
})

describe('filteredCollection', () => {
  const base = cosmeticOf(micah, t, 'fr')
  const badge = base.badge!
  const old: CosmeticSummary = { ...base, title: 'Ancien', earned: true, acquiredAt: '2026-01-01T00:00:00Z' }
  const recent: CosmeticSummary = { ...base, title: 'Récent', earned: true, acquiredAt: '2026-10-01T00:00:00Z' }
  const far: CosmeticSummary = { ...base, title: 'Loin', badge: { ...badge, name: 'Badge Rapide · Or', progress: 10 } }
  const close: CosmeticSummary = { ...base, title: 'Proche', badge: { ...badge, progress: 90 } }
  const all = [far, old, close, recent]
  const titles = (filters?: Parameters<typeof filteredCollection>[1]) =>
    filteredCollection(all, filters).map((cosmetic) => cosmetic.title)

  it('range les derniers gagnés, puis les plus proches de l’être', () => {
    expect(titles()).toEqual(['Récent', 'Ancien', 'Proche', 'Loin'])
    expect(titles({ sort: 'CLOSEST' })).toEqual(['Proche', 'Loin', 'Récent', 'Ancien'])
  })

  it('filtre par état', () => {
    expect(titles({ state: 'EARNED' })).toEqual(['Récent', 'Ancien'])
    expect(titles({ state: 'MISSING' })).toEqual(['Proche', 'Loin'])
  })

  it('cherche dans l’article et son badge, sans accent ni casse', () => {
    expect(titles({ q: ' recent' })).toEqual(['Récent'])
    expect(titles({ q: 'RAPIDE' })).toEqual(['Loin'])
    expect(titles({ q: 'zzz' })).toEqual([])
  })
})
