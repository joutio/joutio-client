import type { QueryPayload } from '../../../core/catalog/catalog.js'
import { MASTERY_TIERS } from '../../topics/domain/mastery.js'
import type { EquippedTitle, MasteryTier } from '../types.js'

/** Le profil public d'un joueur en ressource (`profile`, ADR 0002) : pseudonyme, avatar, pays, bio, bannière, titre. */
export type ProfileResponse = QueryPayload<'profile'>

/** Le titre porté par un joueur, tel que le profil le sert. */
export type EquippedTitleResponse = NonNullable<ProfileResponse['equippedTitle']>

/** Clé d'un titre (`topicId:TIER`), celle des titres débloqués ; `null` sans titre porté. */
export const titleKeyOf = (title: EquippedTitleResponse | null): string | null =>
  title ? `${title.topicId}:${title.tier}` : null

/** Le titre porté tiré de sa clé `topicId:TIER` ; `null` sans clé ou mal formée. */
export function equippedTitleOf(titleKey: string | null): EquippedTitle | null {
  if (!titleKey) return null
  const separator = titleKey.lastIndexOf(':')
  if (separator <= 0 || separator === titleKey.length - 1) return null
  const topicId = titleKey.slice(0, separator).trim()
  const tier = titleKey.slice(separator + 1).trim()
  if (topicId === '' || !(MASTERY_TIERS as readonly string[]).includes(tier)) return null
  return { topicId, tier: tier as MasteryTier }
}
