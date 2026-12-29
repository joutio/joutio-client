import { expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import {
  NO_STAFF_MEDIA_FILTER,
  staffMediaFilterCount,
  staffMediaLabel,
  staffMediaQuery,
  staffMediaSummary,
} from '../domain/media.js'
import type { StaffMediaItem } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const image = (changes: Partial<StaffMediaItem>): StaffMediaItem => ({
  key: 'uploads/abc.webp',
  origin: 'UPLOAD',
  url: 'https://media/uploads/abc.webp',
  sizeBytes: 184_000,
  lastModified: '2026-12-24T10:00:00Z',
  shown: 3,
  uploaders: [],
  ...changes,
})

const uploader = (pseudonym: string | null) => ({
  playerId: pseudonym ?? 'gone',
  player: pseudonym ? ({ pseudonym } as NonNullable<StaffMediaItem['uploaders'][number]['player']>) : null,
})

it('demande au serveur les seuls filtres actifs, qui se cumulent', () => {
  expect(staffMediaQuery(NO_STAFF_MEDIA_FILTER)).toEqual({})
  const filter = { origin: 'upload', usage: 'unused', deletedUploader: true } as const
  expect(staffMediaQuery(filter)).toEqual({ origin: 'UPLOAD', usage: 'UNUSED', deletedUploader: true })
  expect(staffMediaFilterCount(filter)).toBe(3)
})

it('désigne un envoi par son envoyeur, une image de départ par son nom', () => {
  expect(staffMediaLabel(image({ uploaders: [uploader('Malik'), uploader('Sofia')] }), t)).toBe('Malik et 1 autre')
  expect(staffMediaLabel(image({ uploaders: [uploader(null)] }), t)).toBe('Compte supprimé')
  expect(staffMediaLabel(image({ origin: 'SEED', key: 'wikipedia/tigre.jpg' }), t)).toBe('tigre.jpg')
  expect(staffMediaLabel(image({}), t)).toBe('abc.webp')
})

it('dit les affichages et la taille', () => {
  expect(staffMediaSummary(image({}), t, 'fr')).toBe('Affichée 3 fois · 184 Ko')
  expect(staffMediaSummary(image({ shown: 0, sizeBytes: 1_240_000 }), t, 'fr')).toBe('Affichée nulle part · 1,2 Mo')
})
