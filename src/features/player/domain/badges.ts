import { formatNumber } from '../../../core/i18n/format.js'
import { isMessageKey, type MessageKey, type Translator } from '../../../core/i18n/translate.js'
import { MASTERY_TIERS, type MasteryTier } from '../../topics/types.js'
import type { BadgeCollection, BadgeCollectionItem, BadgeFamily, BadgeItem } from '../types.js'

const TIERS: readonly MasteryTier[] = MASTERY_TIERS

/** Unité d'un compteur (`badges.unit.*`), par métrique. */
const UNITS = new Set([
  'HUMAN_DUELS',
  'HUMAN_WINS',
  'WIN_STREAK',
  'PERFECT_DUELS',
  'FAST_ANSWERS',
  'DAILY_STREAK',
  'FOLLOWERS_GAINED',
  'CHALLENGES_SENT',
  'IMAGE_CORRECT',
  'TOPIC_MASTERY',
  'DISTINCT_TOPICS',
  'EARNED_BADGES',
  'ONE_SHOT',
])

/** Exploits connus (`Badge` de progression), dont les apps ont le nom et le critère traduits. */
const FEATS = new Set(['FIRST_WIN', 'LIGHTNING', 'PERFECT', 'STREAK_MASTER'])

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

const familyText = (family: string, t: Translator) => {
  const name = `badges.family.${family}`
  const description = `badges.family.${family}.text`
  return {
    name: isMessageKey(name) ? t(name) : family,
    description: isMessageKey(description) ? t(description) : '',
  }
}

function summaryOf(
  family: BadgeFamily,
  badges: readonly BadgeCollectionItem[],
  t: Translator,
  language: string,
): BadgeFamilySummary {
  const sorted = [...badges].sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier))
  const current = sorted.find((badge) => !badge.earned)
  const count = (value: number) => formatNumber(value, language)
  // Exploits : un haut fait nommé par ligne, avec son critère de déblocage en toutes lettres (jamais « 1 exploit »).
  const feat = family === 'EXPLOIT'

  /** Unité en toutes lettres et accordée (« Encore 1 victoire », « Encore 1 166 points d'expérience »). */
  const remainingOf = (badge: BadgeCollectionItem) => {
    const left = Math.max(0, badge.target - badge.progress)
    if (!UNITS.has(badge.metric)) return t('badges.remainingPlain', { count: count(left) })
    const many = left > 1
    const unit = t(`badges.${many ? 'unitLong' : 'unitOne'}.${badge.metric}` as MessageKey)
    return t(many ? 'badges.remainingMany' : 'badges.remainingOne', { count: count(left), unit })
  }

  const titleOf = (badge: BadgeCollectionItem) => {
    if (!feat) return undefined
    return FEATS.has(badge.code) ? t(`badges.feat.${badge.code}` as MessageKey) : badge.label
  }

  const ruleOf = (badge: BadgeCollectionItem) => {
    if (feat) return FEATS.has(badge.code) ? t(`badges.featRule.${badge.code}` as MessageKey) : ''
    const unit = UNITS.has(badge.metric) ? t(`badges.unit.${badge.metric}` as MessageKey) : ''
    return `${count(badge.target)} ${unit}`.trim()
  }

  const statusOf = (badge: BadgeCollectionItem) => {
    if (badge.earned) return t('badges.earned')
    if (feat || badge !== current) return '—'
    return `${count(badge.progress)} / ${count(badge.target)}`
  }

  const progress = current
    ? Math.round((Math.min(current.progress, current.target) / Math.max(1, current.target)) * 100)
    : 100
  return {
    family,
    ...familyText(family, t),
    earned: sorted.filter((badge) => badge.earned).length,
    progress,
    remaining: current && !feat ? remainingOf(current) : undefined,
    feats: feat ? sorted.map((badge) => ({ tier: badge.tier, earned: badge.earned })) : undefined,
    rungs: sorted.map((badge) => ({
      tier: badge.tier,
      title: titleOf(badge),
      rule: ruleOf(badge),
      status: statusOf(badge),
      earned: badge.earned,
    })),
  }
}

/** Les familles de la collection qui ont des badges, dans l'ordre du serveur. */
export const badgeFamiliesOf = (collection: BadgeCollection, t: Translator, language: string): BadgeFamilySummary[] =>
  collection.families
    .filter((group) => group.badges.length > 0)
    .map((group) => summaryOf(group.family, group.badges, t, language))

/** Les textes de l'écran de déblocage d'un badge (`resultat.md` § 3) : nom, famille et phrase de la famille. */
export function badgeUnlockTextOf(badge: BadgeItem, t: Translator) {
  const family = familyText(badge.family, t)
  return {
    name: FEATS.has(badge.code) ? t(`badges.feat.${badge.code}` as MessageKey) : badge.label,
    family: family.name,
    text: family.description,
  }
}

export const badgesSummary = (collection: BadgeCollection, t: Translator) =>
  t('badges.summary', {
    earned: collection.earnedCount,
    total: collection.totalCount,
    families: collection.families.length,
  })
