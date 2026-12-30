import { formatNumber } from '../../../core/i18n/format.js'
import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { StaffMediaFilters } from '../screens.js'
import type { AdminMediaStats, StaffMediaItem, StaffMediaPlace, StaffMediaTrace } from '../types.js'
import { staffDate } from './players.js'

/** Ce à quoi sert une image ; `unused` : à rien. */
export type StaffMediaUse = 'profile' | 'topic' | 'pictogram' | 'question' | 'unused'
export type StaffMediaSource = 'all' | 'upload' | 'seed'
export type StaffMediaSort = NonNullable<StaffMediaFilters['sort']>

/** Filtres de Modération › Médias : les utilisations s'ajoutent entre elles, le reste se cumule. */
export interface StaffMediaFilter {
  uses: readonly StaffMediaUse[]
  source: StaffMediaSource
}

export const NO_STAFF_MEDIA_FILTER: StaffMediaFilter = { uses: [], source: 'all' }

type ServedUse = StaffMediaPlace['use']

/** Les utilisations dans leur ordre, et ce que chacune demande au serveur ; sans `use`, les images non utilisées. */
export const STAFF_MEDIA_USES: readonly { value: StaffMediaUse; label: MessageKey; use?: ServedUse }[] = [
  { value: 'profile', label: 'moderation.mediaProfiles', use: 'PROFILE_BANNER' },
  { value: 'topic', label: 'moderation.mediaTopics', use: 'TOPIC_BANNER' },
  { value: 'pictogram', label: 'moderation.mediaPictograms', use: 'PICTOGRAM' },
  { value: 'question', label: 'moderation.mediaQuestions', use: 'QUESTION' },
  { value: 'unused', label: 'moderation.mediaUnused' },
]

/** Qui a ajouté l'image, le premier choix par défaut. */
export const STAFF_MEDIA_SOURCES: readonly {
  value: StaffMediaSource
  label: MessageKey
  query: Pick<StaffMediaFilters, 'origin'>
}[] = [
  { value: 'all', label: 'moderation.mediaAnyone', query: {} },
  { value: 'upload', label: 'moderation.mediaPlayers', query: { origin: 'UPLOAD' } },
  { value: 'seed', label: 'moderation.mediaJoutio', query: { origin: 'SEED' } },
]

/** Les tris, le premier par défaut. */
export const STAFF_MEDIA_SORTS: readonly { value: StaffMediaSort; label: MessageKey }[] = [
  { value: 'RECENT', label: 'moderation.mediaSortRecent' },
  { value: 'OLDEST', label: 'moderation.mediaSortOldest' },
  { value: 'HEAVIEST', label: 'moderation.mediaSortHeaviest' },
]

export function staffMediaQuery({
  uses,
  source,
}: StaffMediaFilter): Pick<StaffMediaFilters, 'origin' | 'uses' | 'unused'> {
  const served = STAFF_MEDIA_USES.flatMap(({ value, use }) => (use && uses.includes(value) ? [use] : []))
  return {
    ...STAFF_MEDIA_SOURCES.find(({ value }) => value === source)?.query,
    ...(served.length > 0 && { uses: served }),
    ...(uses.includes('unused') && { unused: true }),
  }
}

/** Filtres actifs, pour le badge du bouton Filtres. */
export const staffMediaFilterCount = ({ uses, source }: StaffMediaFilter) => uses.length + Number(source !== 'all')

export const staffMediaFileName = ({ key }: Pick<StaffMediaItem, 'key'>) => key.slice(key.lastIndexOf('/') + 1)

const PLACES: Record<ServedUse, { short: MessageKey; long: MessageKey }> = {
  PROFILE_BANNER: { short: 'moderation.mediaOnProfile', long: 'moderation.mediaProfileBanner' },
  TOPIC_BANNER: { short: 'moderation.mediaOnTopic', long: 'moderation.mediaTopicBanner' },
  PICTOGRAM: { short: 'moderation.mediaPictogram', long: 'moderation.mediaTopicPictogram' },
  QUESTION: { short: 'moderation.mediaQuestion', long: 'moderation.mediaQuestionImage' },
}

const TRACES: Record<StaffMediaTrace, { short: MessageKey; long: MessageKey }> = {
  GAME: { short: 'moderation.mediaTraceGame', long: 'moderation.mediaTraceGames' },
  REPORT: { short: 'moderation.mediaTraceReport', long: 'moderation.mediaTraceReports' },
}

type Uses = Pick<StaffMediaItem, 'places' | 'traces'>

/** Personne ne l'affiche, et ni une partie ni un signalement ne la garde. */
export const staffMediaUnused = ({ places, traces }: Uses) => places.length === 0 && traces.length === 0

/** Où sert l'image, sous sa vignette : « Question », « 3 endroits », « Signalement » (il prime, c'est une preuve), « Non utilisée ». */
export function staffMediaLabel({ places, traces }: Uses, t: Translator) {
  const [first] = places
  if (first) {
    return places.length > 1 ? t('moderation.mediaPlaces', { count: places.length }) : t(PLACES[first.use].short)
  }
  if (traces.length > 0) return t(TRACES[traces.includes('REPORT') ? 'REPORT' : 'GAME'].short)
  return t('moderation.mediaNotUsed')
}

/** Ce qui garde l'image telle qu'elle a été montrée : « Parties jouées », « Signalements ». */
export const staffMediaTrace = (trace: StaffMediaTrace, t: Translator) => ({
  name: t(TRACES[trace].long),
  detail: t('moderation.mediaTraceText'),
})

/** Un endroit où l'image est affichée : le joueur ou le sujet, puis ce qu'elle y est. */
export const staffMediaPlace = ({ use, player, topic }: StaffMediaPlace, t: Translator) => ({
  name: player?.pseudonym ?? topic?.name ?? '',
  detail: t(PLACES[use].long),
})

/** « 184 Ko », « 1,2 Mo ». */
export function staffMediaSize(bytes: number, t: Translator, language: string) {
  if (bytes < 1_000_000) {
    return t('moderation.mediaKilobytes', { size: formatNumber(Math.max(1, Math.round(bytes / 1_000)), language) })
  }
  return t('moderation.mediaMegabytes', { size: formatNumber(Math.round(bytes / 100_000) / 10, language) })
}

/** Ce que dit la confirmation d'une suppression : elle prévient d'emblée si l'image est utilisée. */
export function staffMediaDeletion(used: number, traces: readonly StaffMediaTrace[], t: Translator) {
  if (used > 0) {
    return {
      title: t('moderation.mediaDeleteUsedTitle'),
      message: used === 1 ? t('moderation.mediaDeleteUsedOne') : t('moderation.mediaDeleteUsedMany', { count: used }),
      confirm: t('moderation.mediaDeleteAnyway'),
    }
  }
  const [first] = traces
  if (!first) {
    return {
      title: t('moderation.mediaDeleteTitle'),
      message: t('moderation.mediaDeleteText'),
      confirm: t('moderation.mediaDelete'),
    }
  }
  const kept = first === 'GAME' ? 'moderation.mediaDeleteGames' : 'moderation.mediaDeleteReports'
  return {
    title: t('moderation.mediaDeleteTitle'),
    message: t(traces.length > 1 ? 'moderation.mediaDeleteTraces' : kept),
    confirm: t('moderation.mediaDeleteAnyway'),
  }
}

/** Ce que la prochaine purge efface : les orphelines, et les images enregistrées dont le fichier a disparu. */
export const staffMediaPurgeable = ({
  orphanObjectCount,
  danglingAssetCount,
}: Pick<AdminMediaStats, 'orphanObjectCount' | 'danglingAssetCount'>) => orphanObjectCount + danglingAssetCount

/** Les textes de la purge, accordés à son total. */
export const staffMediaPurge = (count: number, t: Translator) => ({
  action: t(count > 1 ? 'moderation.mediaPurgeMany' : 'moderation.mediaPurgeOne', { count }),
  title: t(count > 1 ? 'moderation.mediaPurgeManyTitle' : 'moderation.mediaPurgeOneTitle', { count }),
  message: t('moderation.mediaPurgeText'),
  confirm: t('moderation.mediaPurge'),
  done: t(count > 1 ? 'moderation.mediaPurgeManyDone' : 'moderation.mediaPurgeOneDone', { count }),
})

/** « 24 déc. 2026 ». */
export const staffMediaDate = ({ lastModified }: StaffMediaItem, language: string) => staffDate(lastModified, language)

/** « 1 image », « 1 284 images ». */
export const staffMediaCount = (count: number, t: Translator, language: string) =>
  t(count > 1 ? 'moderation.mediaMany' : 'moderation.mediaOne', { count: formatNumber(count, language) })

/** Les origines du stockage, dans leur ordre. */
const ORIGINS: readonly { origin: string; label: MessageKey }[] = [
  { origin: 'UPLOAD', label: 'search.players' },
  { origin: 'SEED', label: 'moderation.mediaJoutio' },
  { origin: 'OTHER', label: 'moderation.storageOther' },
]

/** Modération › Stockage : une ligne par origine présente, le total, et ce que la purge effacerait (`null` : rien). */
export function staffStorage(stats: AdminMediaStats, t: Translator, language: string) {
  const line = (count: number, bytes: number) => ({
    images: staffMediaCount(count, t, language),
    size: staffMediaSize(bytes, t, language),
  })
  const purgeable = staffMediaPurgeable(stats)
  const purge = line(purgeable, stats.orphanObjectBytes)
  // Une image dont le fichier a disparu n'occupe plus rien.
  const freed = stats.orphanObjectBytes > 0 ? t('common.dotPair', { a: purge.images, b: purge.size }) : purge.images
  return {
    origins: ORIGINS.flatMap(({ origin, label }) =>
      stats.buckets
        .filter((bucket) => bucket.origin === origin)
        .map(({ count, bytes }) => ({ origin, label: t(label), ...line(count, bytes) })),
    ),
    total: line(
      stats.buckets.reduce((sum, { count }) => sum + count, 0),
      stats.buckets.reduce((sum, { bytes }) => sum + bytes, 0),
    ),
    purge: purgeable > 0 ? freed : null,
  }
}
