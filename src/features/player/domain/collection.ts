import { formatDate, formatNumber } from '../../../core/i18n/format.js'
import type { Translator } from '../../../core/i18n/translate.js'
import type { AvatarStyle, AvatarTrait, BadgeFamily, CosmeticItem, EarnedCosmeticItem } from '../types.js'
import { badgeCriterionOf, badgeNameOf } from './badges.js'

export type CosmeticCode = CosmeticItem['code']
export type CosmeticType = CosmeticItem['type']
export type EmoteCode = Extract<CosmeticCode, `${string}_EMOTE`>
type Condition = NonNullable<CosmeticItem['unlocks'][number]['condition']>

const COSMETIC_TYPES: readonly CosmeticType[] = ['AVATAR_STYLE', 'AVATAR_TRAIT', 'EMOTE']

/** Les sortes présentes au Coffre, dans leur ordre : celles que propose le filtre. */
export const cosmeticTypesOf = (cosmetics: readonly CosmeticSummary[]) =>
  COSMETIC_TYPES.filter((type) => cosmetics.some((cosmetic) => cosmetic.type === type))

const isEmote = (code: CosmeticCode): code is EmoteCode => code.endsWith('_EMOTE')

/** Articles montrés dans l'onglet Coffre du profil ; les autres ont leur page. */
export const COLLECTION_PREVIEW = 10

/** Le palier de badge qui donne un cosmétique. */
export interface CosmeticBadge {
  family: BadgeFamily
  tier: Condition['tier']
  /** « Badge Assidu · Bronze ». */
  name: string
  /** Ce qu'il faut faire : « 7 jours de jeu d'affilée. » */
  criterion: string
  /** « 3 / 7 ». */
  count: string
  /** Avancement, de 0 à 100. */
  progress: number
}

/** Un article, nommé ; le visuel est à chaque app. */
export interface CosmeticLook {
  code: CosmeticCode
  type: CosmeticType
  title: string
  /** « Style d'avatar ». */
  kind: string
  /** « Nouveau style d'avatar », quand il vient d'être gagné. */
  announcement: string
  /** À quoi il sert. */
  use: string
  /** Le style qu'il ouvre, pour un style d'avatar. */
  avatarStyle: AvatarStyle | null
  /** La valeur qu'il ouvre dans un style, pour un trait d'avatar. */
  avatarTrait: AvatarTrait | null
  /** L'emote qu'il donne, pour une emote. */
  emote: EmoteCode | null
}

/** Un article du Coffre : comment il s'obtient et où en est le joueur. */
export interface CosmeticSummary extends CosmeticLook {
  /** Gagné : il lui reste, avec ou sans Premium. */
  earned: boolean
  /** Date ISO du gain. */
  acquiredAt?: string
  /** Possédé, ou prêté par Premium. */
  usable: boolean
  /** Ce que Premium en fait ; absent une fois gagné, ou s'il n'en fait pas partie. */
  premiumNote?: string
  /** Absent d'un article qu'aucun badge ne donne. */
  badge?: CosmeticBadge
}

function cosmeticBadgeOf(condition: Condition, t: Translator, language: string): CosmeticBadge {
  const { family, tier, target, progress } = condition
  return {
    family,
    tier,
    name: t('collection.badge', { badge: badgeNameOf(condition, t) }),
    criterion: badgeCriterionOf(condition, t, language),
    count: `${formatNumber(progress, language)} / ${formatNumber(target, language)}`,
    progress: Math.round((progress / target) * 100),
  }
}

function premiumNoteOf({ unlocks, usable }: CosmeticItem, earned: boolean, t: Translator) {
  if (earned || !unlocks.some(({ type }) => type === 'PREMIUM')) return undefined
  if (unlocks.length === 1) return t('avatar.rulePremium')
  return usable ? t('collection.lent') : t('collection.alsoPremium')
}

/** Un article du Coffre, ou celui qu'un badge vient de donner. */
export function cosmeticLookOf(
  { code, type, avatarStyle, avatarTrait }: EarnedCosmeticItem,
  t: Translator,
): CosmeticLook {
  return {
    code,
    type,
    title: t(`collection.cosmetic.${code}`),
    kind: t(`collection.kind.${type}`),
    announcement: t(`collection.new.${type}`),
    use: avatarTrait
      ? t('collection.use.AVATAR_TRAIT', { style: t(`collection.cosmetic.${avatarTrait.style}_AVATAR`) })
      : t(`collection.use.${type}`),
    avatarStyle,
    avatarTrait,
    emote: isEmote(code) ? code : null,
  }
}

/** L'article qui ouvre cette valeur d'un trait, dans l'éditeur d'avatar ; absent, elle est libre. */
export const traitCosmeticOf = (
  cosmetics: readonly CosmeticSummary[],
  { style, trait, value }: AvatarTrait,
): CosmeticSummary | undefined =>
  cosmetics.find(
    ({ avatarTrait }) => avatarTrait?.style === style && avatarTrait.trait === trait && avatarTrait.value === value,
  )

export function cosmeticOf(cosmetic: CosmeticItem, t: Translator, language: string): CosmeticSummary {
  const { acquiredAt, unlocks, usable } = cosmetic
  const condition = unlocks.find(({ type }) => type === 'BADGE')?.condition
  const earned = acquiredAt !== null
  return {
    ...cosmeticLookOf(cosmetic, t),
    earned,
    acquiredAt: acquiredAt ?? undefined,
    usable,
    premiumNote: premiumNoteOf(cosmetic, earned, t),
    badge: condition ? cosmeticBadgeOf(condition, t, language) : undefined,
  }
}

/** Jour du gain, court : « 23 oct. ». */
export const acquisitionDay = (acquiredAt: string, language: string) =>
  formatDate(new Date(acquiredAt), language, { day: 'numeric', month: 'short' })

export type CosmeticState = 'ALL' | 'EARNED' | 'MISSING'
/** `RECENT` : les gagnés du plus récent au plus ancien, puis les plus proches de l'être ; `CLOSEST` : l'inverse. */
export type CosmeticSort = 'RECENT' | 'CLOSEST'

export interface CollectionFilters {
  /** Cherche dans le nom de l'article et de son badge. */
  q?: string
  state?: CosmeticState
  /** Absent : toutes les sortes. */
  type?: CosmeticType
  sort?: CosmeticSort
}

const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Le Coffre trié et filtré : l'écran sert tout le catalogue d'un coup. */
export function filteredCollection(
  cosmetics: readonly CosmeticSummary[],
  { q = '', state = 'ALL', type, sort = 'RECENT' }: CollectionFilters = {},
): CosmeticSummary[] {
  const term = searchable(q.trim())
  const found = cosmetics.filter(
    (cosmetic) =>
      (!type || cosmetic.type === type) && searchable(`${cosmetic.title} ${cosmetic.badge?.name ?? ''}`).includes(term),
  )
  const earned = found
    .filter((cosmetic) => cosmetic.earned)
    .sort((a, b) => (b.acquiredAt ?? '').localeCompare(a.acquiredAt ?? ''))
  const missing = found
    .filter((cosmetic) => !cosmetic.earned)
    .sort((a, b) => (b.badge?.progress ?? 0) - (a.badge?.progress ?? 0))
  if (state === 'EARNED') return earned
  if (state === 'MISSING') return missing
  return sort === 'CLOSEST' ? [...missing, ...earned] : [...earned, ...missing]
}
