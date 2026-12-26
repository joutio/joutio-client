import { expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import { missingForPublication } from '../domain/topic.js'

const t = (key: Parameters<typeof translate>[1], values?: Record<string, string | number>) => translate('fr', key, values)

it('dit tout ce qui manque à un brouillon pour être publié', () => {
  expect(missingForPublication({ names: {}, category: null, playable: { count: 0, minimum: 7 } }, t)).toEqual([
    'un nom (français ou anglais)',
    'un univers',
    '7 questions approuvées',
  ])
  expect(
    missingForPublication({ names: { en: 'Rome' }, category: 'HISTORY', playable: { count: 7, minimum: 7 } }, t),
  ).toEqual([])
})
