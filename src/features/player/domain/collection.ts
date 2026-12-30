import { formatDate, formatNumber } from '../../../core/i18n/format.js'
import type { Translator } from '../../../core/i18n/translate.js'
import type { ArticleItem, AvatarStyle, BadgeFamily } from '../types.js'
import { badgeCriterionOf, badgeNameOf } from './badges.js'

export type ArticleCode = ArticleItem['code']
export type ArticleType = ArticleItem['type']

export const ARTICLE_TYPES: readonly ArticleType[] = ['AVATAR_STYLE']

/** Articles montrés dans l'onglet Coffre du profil ; les autres ont leur page. */
export const COLLECTION_PREVIEW = 10

/** Le palier de badge qui donne un article. */
export interface ArticleBadge {
  family: BadgeFamily
  tier: NonNullable<ArticleItem['condition']>['tier']
  /** « Badge Assidu · Bronze ». */
  name: string
  /** Ce qu'il faut faire : « 7 jours de jeu d'affilée. » */
  criterion: string
  /** « 3 / 7 ». */
  count: string
  /** Avancement, de 0 à 100. */
  progress: number
}

/** Un article du Coffre, mis en forme ; le visuel est à chaque app. */
export interface ArticleSummary {
  code: ArticleCode
  type: ArticleType
  title: string
  /** « Style d'avatar ». */
  kind: string
  /** Le style qu'il ouvre, pour un style d'avatar. */
  avatarStyle: AvatarStyle | null
  /** Gagné : il lui reste, avec ou sans Premium. */
  earned: boolean
  /** Date ISO du premier gain. */
  acquiredAt?: string
  /** Possédé, ou prêté par Premium. */
  usable: boolean
  /** Prêté par Premium, pas encore gagné. */
  lent: boolean
  /** À quoi il sert. */
  use: string
  /** Absent d'un article qu'aucun badge ne donne. */
  badge?: ArticleBadge
}

function articleBadgeOf(
  condition: ArticleItem['condition'],
  t: Translator,
  language: string,
): ArticleBadge | undefined {
  if (!condition) return undefined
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

export function articleOf(article: ArticleItem, t: Translator, language: string): ArticleSummary {
  const { code, type, avatarStyle, acquisitions, condition, usable } = article
  const earned = acquisitions.length > 0
  return {
    code,
    type,
    title: t(`collection.article.${code}`),
    kind: t(`collection.kind.${type}`),
    avatarStyle,
    earned,
    acquiredAt: acquisitions[0]?.acquiredAt,
    usable,
    lent: usable && !earned,
    use: t(`collection.use.${type}`),
    badge: articleBadgeOf(condition, t, language),
  }
}

/** Jour du gain, court : « 23 oct. ». */
export const acquisitionDay = (acquiredAt: string, language: string) =>
  formatDate(new Date(acquiredAt), language, { day: 'numeric', month: 'short' })

/** Sous le titre d'une ligne : sa sorte, et Premium s'il le prête. */
export const articleSubtitle = ({ kind, lent }: ArticleSummary, t: Translator) =>
  lent ? t('collection.lentKind', { kind }) : kind

/** À droite d'une ligne : le jour du gain, sinon l'avancement. */
export const articleValue = ({ acquiredAt, badge }: ArticleSummary, language: string) =>
  acquiredAt ? acquisitionDay(acquiredAt, language) : (badge?.count ?? '')

export type ArticleState = 'ALL' | 'EARNED' | 'MISSING'
/** `RECENT` : les gagnés du plus récent au plus ancien, puis les plus proches de l'être ; `CLOSEST` : l'inverse. */
export type ArticleSort = 'RECENT' | 'CLOSEST'

export interface CollectionFilters {
  /** Cherche dans le nom de l'article et de son badge. */
  q?: string
  state?: ArticleState
  /** Absent : toutes les sortes. */
  type?: ArticleType
  sort?: ArticleSort
}

const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Le Coffre trié et filtré : l'écran sert tout le catalogue d'un coup. */
export function filteredCollection(
  articles: readonly ArticleSummary[],
  { q = '', state = 'ALL', type, sort = 'RECENT' }: CollectionFilters = {},
): ArticleSummary[] {
  const term = searchable(q.trim())
  const found = articles.filter(
    (article) =>
      (!type || article.type === type) && searchable(`${article.title} ${article.badge?.name ?? ''}`).includes(term),
  )
  const earned = found
    .filter((article) => article.earned)
    .sort((a, b) => (b.acquiredAt ?? '').localeCompare(a.acquiredAt ?? ''))
  const missing = found
    .filter((article) => !article.earned)
    .sort((a, b) => (b.badge?.progress ?? 0) - (a.badge?.progress ?? 0))
  if (state === 'EARNED') return earned
  if (state === 'MISSING') return missing
  return sort === 'CLOSEST' ? [...missing, ...earned] : [...earned, ...missing]
}
