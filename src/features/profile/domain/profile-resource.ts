import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Le profil public d'un joueur en ressource (`profile`, ADR 0002) : pseudonyme, avatar, pays, bio, bannière, titre. */
export type ProfileResponse = QueryPayload<'profile'>

/** Le titre porté par un joueur, tel que le profil le sert. */
export type EquippedTitleResponse = NonNullable<ProfileResponse['equippedTitle']>

/** Clé d'un titre (`topicId:TIER`), celle des titres débloqués ; `null` sans titre porté. */
export const titleKeyOf = (title: EquippedTitleResponse | null): string | null =>
  title ? `${title.topicId}:${title.tier}` : null

/** Le titre porté tiré de sa clé `topicId:TIER` ; `null` sans clé. */
export function equippedTitleOf(titleKey: string | null): EquippedTitleResponse | null {
  if (!titleKey) return null
  const separator = titleKey.lastIndexOf(':')
  return { topicId: titleKey.slice(0, separator), tier: titleKey.slice(separator + 1) }
}
