import type { ApiError } from '../../../core/types/common.js'

/**
 * Plafonds du plan : les services les jugent (matchmaking pour les défis et salons, theme pour les sujets et
 * questions) et refusent avec `context.limit` (celui du joueur) et `context.premiumLimit` (celui de Premium). Le client
 * n'en garde aucune copie : il reconnaît le refus et ouvre la feuille Premium, chiffrée par le refus.
 */
export const QUOTA_PROBLEMS = {
  challenges: 'urn:joutio:challenge:quotaExceeded',
  rooms: 'urn:joutio:room:quotaExceeded',
  drafts: 'urn:joutio:topic:draftQuotaExceeded',
  topics: 'urn:joutio:topic:quotaExceeded',
  questions: 'urn:joutio:question:quotaExceeded',
  frozen: 'urn:joutio:topic:overQuota',
} as const

export type QuotaProblem = keyof typeof QUOTA_PROBLEMS

const asError = (error: unknown): Partial<ApiError> | null =>
  typeof error === 'object' && error !== null ? (error as Partial<ApiError>) : null

/** Le plafond atteint d'après une erreur, ou `null` si ce n'en est pas une. */
export const quotaProblemOf = (error: unknown): QuotaProblem | null => {
  const type = asError(error)?.type
  const entry = Object.entries(QUOTA_PROBLEMS).find(([, urn]) => urn === type)
  return entry ? (entry[0] as QuotaProblem) : null
}

const contextNumber = (error: unknown, name: string): number | null => {
  const value = asError(error)?.context?.[name]
  return typeof value === 'number' ? value : null
}

/** Un refus de plafond : le plafond atteint et celui du joueur (`context.limit`), Premium compris. */
export interface QuotaRefusal {
  problem: QuotaProblem
  limit: number
}

/** Le refus de plafond d'une erreur, ou `null` si ce n'en est pas un. */
export function quotaRefusalOf(error: unknown): QuotaRefusal | null {
  const problem = quotaProblemOf(error)
  const limit = contextNumber(error, 'limit')
  return problem && limit !== null ? { problem, limit } : null
}

/** Raisons d'ouvrir la feuille Premium (`design/specs/screens/premium.md` § 2). */
export type PremiumReason = 'quota' | 'drafts' | 'topics' | 'questions' | 'team' | 'frozen'

const REASONS: Record<QuotaProblem, PremiumReason> = {
  challenges: 'quota',
  rooms: 'quota',
  drafts: 'drafts',
  topics: 'topics',
  questions: 'questions',
  frozen: 'frozen',
}

/** Ce que la feuille Premium propose après un refus : la raison de l'accroche, le plafond du joueur et celui de Premium. */
export interface PremiumOffer {
  reason: PremiumReason
  limit: number
  premiumLimit: number
}

/**
 * L'offre Premium d'un refus de plafond, ou `null` : ce n'est pas un refus de plafond, ou Premium ne monte pas ce
 * plafond (salons contre le bot, joueur déjà Premium) ; l'app affiche alors le refus tel quel.
 */
export function premiumOfferOf(error: unknown): PremiumOffer | null {
  const problem = quotaProblemOf(error)
  const limit = contextNumber(error, 'limit')
  const premiumLimit = contextNumber(error, 'premiumLimit')
  if (!problem || limit === null || premiumLimit === null || premiumLimit <= limit) return null
  return { reason: REASONS[problem], limit, premiumLimit }
}
