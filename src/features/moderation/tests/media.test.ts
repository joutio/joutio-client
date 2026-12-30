import { expect, it } from 'vitest'
import { translate } from '../../../core/i18n/translate.js'
import {
  NO_STAFF_MEDIA_FILTER,
  staffMediaDeletion,
  staffMediaFilterCount,
  staffMediaLabel,
  staffMediaPlace,
  staffMediaPurge,
  staffMediaPurgeable,
  staffMediaQuery,
  staffMediaSize,
  staffMediaTrace,
  staffMediaUnused,
  staffStorage,
} from '../domain/media.js'
import type { StaffMediaPlace } from '../types.js'

const t = (key: Parameters<typeof translate>[1], values?: Parameters<typeof translate>[2]) =>
  translate('fr', key, values)

const onTopic = (use: StaffMediaPlace['use'], name: string) =>
  ({ use, player: null, topic: { name } as StaffMediaPlace['topic'] }) satisfies StaffMediaPlace
const onProfile = (pseudonym: string) =>
  ({ use: 'PROFILE_BANNER', player: { pseudonym } as StaffMediaPlace['player'], topic: null }) satisfies StaffMediaPlace

it('demande au serveur les seuls filtres actifs, « non utilisées » à part', () => {
  expect(staffMediaQuery(NO_STAFF_MEDIA_FILTER)).toEqual({})
  const filter = { uses: ['unused', 'question', 'profile'], source: 'upload' } as const
  expect(staffMediaQuery(filter)).toEqual({ origin: 'UPLOAD', uses: ['PROFILE_BANNER', 'QUESTION'], unused: true })
  expect(staffMediaQuery({ uses: ['unused'], source: 'all' })).toEqual({ unused: true })
  expect(staffMediaFilterCount(filter)).toBe(4)
})

it('dit où sert une image', () => {
  expect(staffMediaLabel({ places: [], traces: [] }, t)).toBe('Non utilisée')
  expect(staffMediaLabel({ places: [onTopic('QUESTION', 'Karnak')], traces: ['GAME'] }, t)).toBe('Question')
  expect(staffMediaLabel({ places: [onProfile('Malik'), onTopic('PICTOGRAM', 'Karnak')], traces: [] }, t)).toBe(
    '2 endroits',
  )
  expect(staffMediaPlace(onProfile('Malik'), t)).toEqual({ name: 'Malik', detail: 'Bannière de profil' })
  expect(staffMediaPlace(onTopic('QUESTION', 'Karnak'), t)).toEqual({ name: 'Karnak', detail: 'Image de question' })
})

it('prévient d’emblée quand la suppression touche une image utilisée', () => {
  expect(staffMediaDeletion(0, [], t).confirm).toBe('Supprimer')
  expect(staffMediaDeletion(3, ['GAME'], t)).toMatchObject({
    message: 'Elle disparaîtra des 3 endroits où elle est utilisée, sans retour possible.',
    confirm: 'Supprimer quand même',
  })
})

it('dit la taille', () => {
  expect(staffMediaSize(184_000, t, 'fr')).toBe('184 Ko')
  expect(staffMediaSize(1_240_000, t, 'fr')).toBe('1,2 Mo')
})

it('ne dit pas « Non utilisée » une image qu’une partie ou un signalement garde', () => {
  expect(staffMediaLabel({ places: [], traces: ['GAME'] }, t)).toBe('Partie jouée')
  expect(staffMediaLabel({ places: [], traces: ['GAME', 'REPORT'] }, t)).toBe('Signalement')
  expect(staffMediaUnused({ places: [], traces: ['GAME'] })).toBe(false)
  expect(staffMediaUnused({ places: [], traces: [] })).toBe(true)
  expect(staffMediaTrace('GAME', t)).toEqual({ name: 'Parties jouées', detail: "Telle qu'elle a été montrée" })
  expect(staffMediaDeletion(0, ['REPORT'], t)).toMatchObject({
    title: 'Supprimer cette image ?',
    message: 'Elle disparaîtra des signalements qui la montrent encore, sans retour possible.',
    confirm: 'Supprimer quand même',
  })
  expect(staffMediaDeletion(0, ['GAME', 'REPORT'], t).message).toBe(
    'Elle disparaîtra des parties jouées et des signalements qui la montrent encore, sans retour possible.',
  )
})

it('compte ce que la purge efface, et accorde ses textes', () => {
  expect(staffMediaPurgeable({ orphanObjectCount: 4, danglingAssetCount: 2 })).toBe(6)
  expect(staffMediaPurge(6, t)).toMatchObject({ action: 'Purger 6 images', done: '6 images supprimées' })
  expect(staffMediaPurge(1, t)).toMatchObject({ title: 'Purger 1 image ?', done: '1 image supprimée' })
})

it('range le stockage par origine, avec son total et ce que la purge effacerait', () => {
  const stats = {
    buckets: [
      { origin: 'OTHER', count: 1, bytes: 20_000 },
      { origin: 'UPLOAD', count: 1284, bytes: 412_000_000 },
    ],
    assets: { count: 1284, bytes: 412_000_000, owners: 7 },
    orphanObjectCount: 4,
    orphanObjectBytes: 2_300_000,
    danglingAssetCount: 2,
    truncated: false,
  }
  const read = staffStorage(stats, t, 'fr')

  expect(read.origins.map(({ label, size }) => [label, size])).toEqual([
    ['Joueurs', '412 Mo'],
    ['Pictogrammes et autres', '20 Ko'],
  ])
  expect(read.total.images.replace(/\s/g, ' ')).toBe('1 285 images')
  expect(read.purge).toBe('6 images · 2,3 Mo')
  expect(staffStorage({ ...stats, orphanObjectCount: 0, orphanObjectBytes: 0 }, t, 'fr').purge).toBe('2 images')
  expect(staffStorage({ ...stats, orphanObjectCount: 0, danglingAssetCount: 0 }, t, 'fr').purge).toBeNull()
})
