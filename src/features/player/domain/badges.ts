import { formatNumber } from '../../../core/i18n/format.js'
import { tierKey, type MessageKey, type Translator } from '../../../core/i18n/translate.js'
import type { MasteryTier } from '../../topics/types.js'
import type { BadgeCollection, BadgeCollectionItem, BadgeFamily, BadgeItem } from '../types.js'

type BadgeCode = BadgeItem['code']
type BadgeMetric = BadgeItem['metric']
/** Un compteur d'échelle : `ONE_SHOT` n'a pas de textes, un exploit dit son propre critère. */
type Counter = Exclude<BadgeMetric, 'ONE_SHOT'>

const FEAT_RULES: Partial<Record<BadgeCode, MessageKey>> = {
  FIRST_WIN: 'badges.featRule.FIRST_WIN',
  LIGHTNING: 'badges.featRule.LIGHTNING',
  PERFECT: 'badges.featRule.PERFECT',
  STREAK_MASTER: 'badges.featRule.STREAK_MASTER',
}

/** L'unité d'un compteur en toutes lettres, accordée avec la quantité. */
const unitOf = (metric: Counter, quantity: number, t: Translator) =>
  t(quantity > 1 ? `badges.unitLong.${metric}` : `badges.unitOne.${metric}`)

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
  const name = t(`badges.name.${code}`)
  return type === 'FEAT' ? name : `${name} · ${t(tierKey(tier))}`
}

function summaryOf(
  family: BadgeFamily,
  badges: readonly BadgeCollectionItem[],
  t: Translator,
  language: string,
): BadgeFamilySummary {
  const count = (value: number) => formatNumber(value, language)
  const rungs = badges.flatMap((badge) =>
    badge.tiers.map((step) => ({ ...step, badge, earned: step.earnedAt !== null })),
  )
  type Rung = (typeof rungs)[number]
  const next = rungs.find((rung) => !rung.earned)
  const reached = next ? Math.min(next.badge.current, next.target) : 0
  // Exploits : un haut fait nommé par ligne, avec son critère de déblocage en toutes lettres (jamais « 1 exploit »).
  const feat = badges.every((badge) => badge.type === 'FEAT')

  /** « Encore 1 victoire », « Encore 1 166 points d'expérience ». */
  const remainingOf = ({ badge: { metric, current }, target }: Rung) => {
    if (metric === 'ONE_SHOT') return undefined
    const left = target - Math.min(current, target)
    const sentence = left > 1 ? 'badges.remainingMany' : 'badges.remainingOne'
    return t(sentence, { count: count(left), unit: unitOf(metric, left, t) })
  }

  const ruleOf = ({ badge: { code, metric }, target }: Rung) => {
    const featRule = FEAT_RULES[code]
    if (featRule) return t(featRule)
    if (metric === 'ONE_SHOT') return ''
    const unit = target > 1 ? t(`badges.unit.${metric}`) : t(`badges.unitOne.${metric}`)
    return `${count(target)} ${unit}`
  }

  const statusOf = (rung: Rung) => {
    if (rung.earned) return t('badges.earned')
    if (feat || rung !== next) return '—'
    return `${count(reached)} / ${count(rung.target)}`
  }

  return {
    family,
    name: t(`badges.family.${family}`),
    description: t(`badges.family.${family}.text`),
    earned: rungs.filter((rung) => rung.earned).length,
    progress: next ? Math.round((reached / next.target) * 100) : 100,
    remaining: next && !feat ? remainingOf(next) : undefined,
    feats: feat ? rungs.map(({ tier, earned }) => ({ tier, earned })) : undefined,
    rungs: rungs.map((rung) => ({
      tier: rung.tier,
      title: feat ? t(`badges.name.${rung.badge.code}`) : undefined,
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

/** Ce qu'il faut faire pour atteindre un palier, en toutes lettres : « 7 jours de jeu d'affilée. » */
export function badgeCriterionOf(
  { code, metric, target }: Pick<BadgeItem, 'code' | 'metric' | 'target'>,
  t: Translator,
  language: string,
) {
  const featRule = FEAT_RULES[code]
  if (featRule) return t(featRule)
  if (metric === 'ONE_SHOT') return ''
  const sentence = target > 1 ? (`badges.criterionMany.${metric}` as const) : (`badges.criterionOne.${metric}` as const)
  return t(sentence, { count: formatNumber(target, language) })
}

/** Les textes de l'écran de déblocage d'un badge (`resultat.md` § 3) : nom, famille, critère atteint et palier suivant. */
export function badgeUnlockTextOf(badge: BadgeItem, t: Translator, language: string) {
  const { metric, next } = badge

  const nextRule = () => {
    if (!next || metric === 'ONE_SHOT') return undefined
    return t('badges.nextRule', {
      count: formatNumber(next.target, language),
      unit: unitOf(metric, next.target, t),
    })
  }

  return {
    name: badgeNameOf(badge, t),
    family: t(`badges.family.${badge.family}`),
    text: badgeCriterionOf(badge, t, language),
    next: next?.tier,
    nextRule: nextRule(),
  }
}

export const badgesSummary = (collection: BadgeCollection, t: Translator) =>
  t('badges.summary', {
    earned: collection.earnedCount,
    total: collection.totalCount,
    families: new Set(collection.badges.map((badge) => badge.family)).size,
  })
