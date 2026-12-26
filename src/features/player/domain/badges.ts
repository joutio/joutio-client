import { formatNumber } from '../../../core/i18n/format.js'
import { tierKey, type MessageKey, type Translator } from '../../../core/i18n/translate.js'
import type { MasteryTier } from '../../topics/types.js'
import type { BadgeCollection, BadgeCollectionItem, BadgeFamily, BadgeItem } from '../types.js'

type BadgeCode = BadgeItem['code']
type BadgeMetric = BadgeItem['metric']
type Counter = Exclude<BadgeMetric, 'ONE_SHOT'>

const badgeTexts = <C extends BadgeCode>(code: C) => ({ name: `badges.name.${code}` as const, featRule: null })
const featTexts = <C extends 'FIRST_WIN' | 'LIGHTNING' | 'PERFECT' | 'STREAK_MASTER'>(code: C) => ({
  name: `badges.name.${code}` as const,
  featRule: `badges.featRule.${code}` as const,
})
const metricTexts = <M extends Counter>(metric: M) => ({
  criterionOne: `badges.criterionOne.${metric}` as const,
  criterionMany: `badges.criterionMany.${metric}` as const,
  unitOne: `badges.unitOne.${metric}` as const,
  unitMany: `badges.unitLong.${metric}` as const,
  ruleUnit: `badges.unit.${metric}` as const,
})
const familyTexts = <F extends BadgeFamily>(family: F) => ({
  name: `badges.family.${family}` as const,
  description: `badges.family.${family}.text` as const,
})

/** Nom de chaque badge du serveur, et critère des exploits : un badge de plus sans texte casse le typecheck. */
const BADGES: Record<BadgeCode, { name: MessageKey; featRule: MessageKey | null }> = {
  FIRST_WIN: featTexts('FIRST_WIN'),
  LIGHTNING: featTexts('LIGHTNING'),
  PERFECT: featTexts('PERFECT'),
  STREAK_MASTER: featTexts('STREAK_MASTER'),
  DUELIST: badgeTexts('DUELIST'),
  WINNER: badgeTexts('WINNER'),
  MASTER: badgeTexts('MASTER'),
  SERIES: badgeTexts('SERIES'),
  ASSIDUITY: badgeTexts('ASSIDUITY'),
  PRECISION: badgeTexts('PRECISION'),
  SPEED: badgeTexts('SPEED'),
  VISION: badgeTexts('VISION'),
  SOCIAL: badgeTexts('SOCIAL'),
  CHALLENGES: badgeTexts('CHALLENGES'),
  EXPLORER: badgeTexts('EXPLORER'),
  COLLECTOR: badgeTexts('COLLECTOR'),
}

/** Textes de chaque compteur ; `ONE_SHOT` n'en a pas, un exploit dit son propre critère. */
const METRICS: Record<BadgeMetric, ReturnType<typeof metricTexts<Counter>> | null> = {
  HUMAN_DUELS: metricTexts('HUMAN_DUELS'),
  HUMAN_WINS: metricTexts('HUMAN_WINS'),
  TOPIC_MASTERY: metricTexts('TOPIC_MASTERY'),
  DISTINCT_TOPICS: metricTexts('DISTINCT_TOPICS'),
  WIN_STREAK: metricTexts('WIN_STREAK'),
  PERFECT_DUELS: metricTexts('PERFECT_DUELS'),
  FAST_ANSWERS: metricTexts('FAST_ANSWERS'),
  DAILY_STREAK: metricTexts('DAILY_STREAK'),
  FOLLOWERS_GAINED: metricTexts('FOLLOWERS_GAINED'),
  CHALLENGES_SENT: metricTexts('CHALLENGES_SENT'),
  IMAGE_CORRECT: metricTexts('IMAGE_CORRECT'),
  EARNED_BADGES: metricTexts('EARNED_BADGES'),
  ONE_SHOT: null,
}

const FAMILIES: Record<BadgeFamily, ReturnType<typeof familyTexts<BadgeFamily>>> = {
  VOLUME: familyTexts('VOLUME'),
  VICTORY: familyTexts('VICTORY'),
  MASTERY: familyTexts('MASTERY'),
  EXPLOIT: familyTexts('EXPLOIT'),
  SERIES: familyTexts('SERIES'),
  ASSIDUITY: familyTexts('ASSIDUITY'),
  SOCIAL: familyTexts('SOCIAL'),
  CHALLENGES: familyTexts('CHALLENGES'),
  VISION: familyTexts('VISION'),
  PRECISION: familyTexts('PRECISION'),
  SPEED: familyTexts('SPEED'),
  EXPLORATION: familyTexts('EXPLORATION'),
  COLLECTION: familyTexts('COLLECTION'),
}

/** Un palier d'une famille, tel que l'affiche l'échelle. */
export interface BadgeRung {
  tier: MasteryTier
  title?: string
  rule: string
  status: string
  earned: boolean
}

/** Une famille de la collection, mise en forme ; l'emblème est à chaque app. */
export interface BadgeFamilySummary {
  family: BadgeFamily
  name: string
  description: string
  /** Paliers acquis, de 0 à 7. */
  earned: number
  /** Avancement vers le palier suivant, en %. */
  progress: number
  /** Ce qui reste avant le palier suivant : « Encore 70 réponses rapides » ; absent une fois les 7 acquis. */
  remaining?: string
  /** Exploits : hauts faits ponctuels, chacun à son palier, sans échelle. */
  feats?: { tier: MasteryTier; earned: boolean }[]
  rungs: BadgeRung[]
}

/** « Duelliste · Bronze » pour le palier d'une échelle, « Éclair » pour un exploit. */
export function badgeNameOf({ code, type, tier }: Pick<BadgeItem, 'code' | 'type' | 'tier'>, t: Translator) {
  const name = t(BADGES[code].name)
  return type === 'FEAT' ? name : `${name} · ${t(tierKey(tier))}`
}

function summaryOf(
  family: BadgeFamily,
  badges: readonly BadgeCollectionItem[],
  t: Translator,
  language: string,
): BadgeFamilySummary {
  const count = (value: number) => formatNumber(value, language)
  const rungs = badges.flatMap((badge) => badge.tiers.map((step) => ({ badge, ...step, earned: step.earnedAt !== null })))
  const next = rungs.find((rung) => !rung.earned)
  const reached = next ? Math.min(next.badge.current, next.target) : 0
  // Exploits : un haut fait nommé par ligne, avec son critère de déblocage en toutes lettres (jamais « 1 exploit »).
  const feat = badges.every((badge) => badge.type === 'FEAT')

  /** Unité en toutes lettres et accordée (« Encore 1 victoire », « Encore 1 166 points d'expérience »). */
  const remainingOf = ({ badge, target }: (typeof rungs)[number]) => {
    const texts = METRICS[badge.metric]
    if (!texts) return undefined
    const left = target - Math.min(badge.current, target)
    const many = left > 1
    const unit = t(many ? texts.unitMany : texts.unitOne)
    return t(many ? 'badges.remainingMany' : 'badges.remainingOne', { count: count(left), unit })
  }

  const ruleOf = ({ badge, target }: (typeof rungs)[number]) => {
    const rule = BADGES[badge.code].featRule
    if (rule) return t(rule)
    const texts = METRICS[badge.metric]
    return texts ? `${count(target)} ${t(target > 1 ? texts.ruleUnit : texts.unitOne)}` : ''
  }

  const statusOf = (rung: (typeof rungs)[number]) => {
    if (rung.earned) return t('badges.earned')
    if (feat || rung !== next) return '—'
    return `${count(reached)} / ${count(rung.target)}`
  }

  return {
    family,
    name: t(FAMILIES[family].name),
    description: t(FAMILIES[family].description),
    earned: rungs.filter((rung) => rung.earned).length,
    progress: next ? Math.round((reached / next.target) * 100) : 100,
    remaining: next && !feat ? remainingOf(next) : undefined,
    feats: feat ? rungs.map(({ tier, earned }) => ({ tier, earned })) : undefined,
    rungs: rungs.map((rung) => ({
      tier: rung.tier,
      title: feat ? t(BADGES[rung.badge.code].name) : undefined,
      rule: ruleOf(rung),
      status: statusOf(rung),
      earned: rung.earned,
    })),
  }
}

/** Les familles de la collection, dans l'ordre du serveur. */
export const badgeFamiliesOf = (collection: BadgeCollection, t: Translator, language: string): BadgeFamilySummary[] =>
  [...new Set(collection.badges.map((badge) => badge.family))].map((family) =>
    summaryOf(
      family,
      collection.badges.filter((badge) => badge.family === family),
      t,
      language,
    ),
  )

/** Les textes de l'écran de déblocage d'un badge (`resultat.md` § 3) : nom, famille, critère atteint et palier suivant. */
export function badgeUnlockTextOf(badge: BadgeItem, t: Translator, language: string) {
  const texts = METRICS[badge.metric]
  const featRule = BADGES[badge.code].featRule

  const criterion = () => {
    if (featRule) return t(featRule)
    if (!texts) return ''
    return t(badge.target > 1 ? texts.criterionMany : texts.criterionOne, {
      count: formatNumber(badge.target, language),
    })
  }

  const nextRule = () => {
    if (!badge.next || !texts) return undefined
    return t('badges.nextRule', {
      count: formatNumber(badge.next.target, language),
      unit: t(badge.next.target > 1 ? texts.unitMany : texts.unitOne),
    })
  }

  return {
    name: badgeNameOf(badge, t),
    family: t(FAMILIES[badge.family].name),
    text: criterion(),
    next: badge.next?.tier,
    nextRule: nextRule(),
  }
}

export const badgesSummary = (collection: BadgeCollection, t: Translator) =>
  t('badges.summary', {
    earned: collection.earnedCount,
    total: collection.totalCount,
    families: new Set(collection.badges.map((badge) => badge.family)).size,
  })
