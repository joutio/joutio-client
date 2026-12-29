import { formatNumber } from '../../../core/i18n/format.js'
import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { StaffMediaFilters } from '../screens.js'
import type { StaffMediaItem } from '../types.js'
import { staffDate } from './players.js'

export type StaffMediaOrigin = 'all' | 'upload' | 'seed'
export type StaffMediaUsage = 'all' | 'shown' | 'unused'
export type StaffMediaSort = NonNullable<StaffMediaFilters['sort']>

/** Filtres de Modération › Médias ; tout se cumule. */
export interface StaffMediaFilter {
  origin: StaffMediaOrigin
  usage: StaffMediaUsage
  /** Les images d'un compte supprimé. */
  deletedUploader: boolean
}

export const NO_STAFF_MEDIA_FILTER: StaffMediaFilter = { origin: 'all', usage: 'all', deletedUploader: false }

/** Les choix dans leur ordre, le premier par défaut, et ce que chacun demande au serveur. */
export const STAFF_MEDIA_ORIGINS: readonly {
  value: StaffMediaOrigin
  label: MessageKey
  query: Pick<StaffMediaFilters, 'origin'>
}[] = [
  { value: 'all', label: 'moderation.mediaAll', query: {} },
  { value: 'upload', label: 'moderation.mediaUploaded', query: { origin: 'UPLOAD' } },
  { value: 'seed', label: 'moderation.mediaSeed', query: { origin: 'SEED' } },
]

export const STAFF_MEDIA_USAGES: readonly {
  value: StaffMediaUsage
  label: MessageKey
  query: Pick<StaffMediaFilters, 'usage'>
}[] = [
  { value: 'all', label: 'moderation.mediaAll', query: {} },
  { value: 'shown', label: 'moderation.mediaShown', query: { usage: 'SHOWN' } },
  { value: 'unused', label: 'moderation.mediaUnused', query: { usage: 'UNUSED' } },
]

/** Les tris, le premier par défaut. */
export const STAFF_MEDIA_SORTS: readonly { value: StaffMediaSort; label: MessageKey }[] = [
  { value: 'RECENT', label: 'moderation.mediaSortRecent' },
  { value: 'OLDEST', label: 'moderation.mediaSortOldest' },
  { value: 'HEAVIEST', label: 'moderation.mediaSortHeaviest' },
  { value: 'LIGHTEST', label: 'moderation.mediaSortLightest' },
]

export const staffMediaQuery = ({
  origin,
  usage,
  deletedUploader,
}: StaffMediaFilter): Pick<StaffMediaFilters, 'origin' | 'usage' | 'deletedUploader'> => ({
  ...STAFF_MEDIA_ORIGINS.find(({ value }) => value === origin)?.query,
  ...STAFF_MEDIA_USAGES.find(({ value }) => value === usage)?.query,
  ...(deletedUploader && { deletedUploader }),
})

/** Filtres actifs, pour le badge du bouton Filtres. */
export const staffMediaFilterCount = ({ origin, usage, deletedUploader }: StaffMediaFilter) =>
  Number(origin !== 'all') + Number(usage !== 'all') + Number(deletedUploader)

export const staffMediaFileName = ({ key }: Pick<StaffMediaItem, 'key'>) => key.slice(key.lastIndexOf('/') + 1)

/** Le fichier d'un envoi n'a qu'un identifiant pour nom : son envoyeur le désigne mieux. */
export function staffMediaLabel({ key, origin, uploaders }: StaffMediaItem, t: Translator) {
  const [first] = uploaders
  if (origin !== 'UPLOAD' || !first) return staffMediaFileName({ key })
  const name = first.player?.pseudonym ?? t('moderation.reporterDeleted')
  if (uploaders.length === 1) return name
  return uploaders.length === 2
    ? t('moderation.mediaAndOne', { name })
    : t('moderation.mediaAndMany', { name, count: uploaders.length - 1 })
}

/** « 184 Ko », « 1,2 Mo ». */
export function staffMediaSize(bytes: number, t: Translator, language: string) {
  if (bytes < 1_000_000) {
    return t('moderation.mediaKilobytes', { size: formatNumber(Math.max(1, Math.round(bytes / 1_000)), language) })
  }
  return t('moderation.mediaMegabytes', { size: formatNumber(Math.round(bytes / 100_000) / 10, language) })
}

export function staffMediaShown(shown: number, t: Translator) {
  if (shown === 0) return t('moderation.mediaShownNever')
  return shown === 1 ? t('moderation.mediaShownOnce') : t('moderation.mediaShownTimes', { count: shown })
}

/** « Affichée 3 fois · 1,2 Mo ». */
export const staffMediaSummary = ({ shown, sizeBytes }: StaffMediaItem, t: Translator, language: string) =>
  `${staffMediaShown(shown, t)} · ${staffMediaSize(sizeBytes, t, language)}`

export const staffMediaOriginLabel = ({ origin }: StaffMediaItem, t: Translator) =>
  t(
    origin === 'UPLOAD'
      ? 'moderation.mediaOriginUpload'
      : origin === 'SEED'
        ? 'moderation.mediaOriginSeed'
        : 'moderation.mediaOriginOther',
  )

/** « 24 déc. 2026 ». */
export const staffMediaDate = ({ lastModified }: StaffMediaItem, language: string) => staffDate(lastModified, language)
