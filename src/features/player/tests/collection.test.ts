import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import {
  articleOf,
  articleSubtitle,
  articleValue,
  filteredCollection,
  type ArticleSummary,
} from '../domain/collection.js'
import type { ArticleItem } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const micah: ArticleItem = {
  code: 'MICAH_AVATAR',
  type: 'AVATAR_STYLE',
  avatarStyle: 'MICAH',
  acquisitions: [],
  condition: {
    code: 'ASSIDUITY',
    type: 'LADDER',
    family: 'ASSIDUITY',
    tier: 'BRONZE',
    metric: 'DAILY_STREAK',
    target: 7,
    progress: 3,
  },
  usable: false,
}

describe('articleOf', () => {
  it('dit comment gagner un article et où en est le joueur', () => {
    const article = articleOf(micah, t, 'fr')

    expect(article).toMatchObject({ title: 'Micah', earned: false, usable: false, lent: false })
    expect(article.badge).toMatchObject({
      name: 'Badge Assidu · Bronze',
      criterion: "7 jours de jeu d'affilée.",
      progress: 43,
    })
    expect(articleValue(article, 'fr')).toBe('3 / 7')
  })

  it('montre le jour du gain une fois gagné', () => {
    const article = articleOf(
      { ...micah, usable: true, acquisitions: [{ origin: 'BADGE', acquiredAt: '2026-10-23T12:00:00Z' }] },
      t,
      'fr',
    )

    expect(article).toMatchObject({ earned: true, lent: false })
    expect(articleValue(article, 'fr')).toBe('23 oct.')
  })

  it('distingue un article prêté par Premium d’un article gagné', () => {
    const article = articleOf({ ...micah, usable: true }, t, 'fr')

    expect(article).toMatchObject({ earned: false, lent: true })
    expect(articleSubtitle(article, t)).toBe("Style d'avatar · Premium")
    expect(articleValue(article, 'fr')).toBe('3 / 7')
  })
})

describe('filteredCollection', () => {
  const base = articleOf(micah, t, 'fr')
  const badge = base.badge!
  const old: ArticleSummary = { ...base, title: 'Ancien', earned: true, acquiredAt: '2026-01-01T00:00:00Z' }
  const recent: ArticleSummary = { ...base, title: 'Récent', earned: true, acquiredAt: '2026-10-01T00:00:00Z' }
  const far: ArticleSummary = { ...base, title: 'Loin', badge: { ...badge, name: 'Badge Rapide · Or', progress: 10 } }
  const close: ArticleSummary = { ...base, title: 'Proche', badge: { ...badge, progress: 90 } }
  const all = [far, old, close, recent]
  const titles = (filters?: Parameters<typeof filteredCollection>[1]) =>
    filteredCollection(all, filters).map((article) => article.title)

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
