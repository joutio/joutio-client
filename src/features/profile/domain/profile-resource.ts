import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Le profil public d'un joueur en ressource (`profile`, ADR 0002) : pseudonyme, avatar, pays, bio, bannière, titre. */
export type ProfileResponse = QueryPayload<'profile'>
export type ProfileEvent = QueryEventOf<'profile'>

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

/** Réducteur de `profile` : la même application que `PlayerProfile.apply` côté serveur, un fait par champ. */
export function onProfileEvent(profile: ProfileResponse, event: ProfileEvent): ProfileResponse {
  switch (event.type) {
    case 'PlayerProfileCreatedEvent':
      return profile
    case 'PlayerPseudonymUpdatedEvent':
      return { ...profile, pseudonym: event.payload.pseudonym }
    case 'PlayerAvatarUpdatedEvent':
      return { ...profile, avatarOptions: event.payload.avatarOptions }
    case 'PlayerBioUpdatedEvent':
      return { ...profile, bio: event.payload.bio }
    case 'PlayerCountryUpdatedEvent':
      return { ...profile, country: event.payload.country }
    case 'PlayerBannerUpdatedEvent':
      return { ...profile, bannerUrl: event.payload.bannerUrl }
    case 'PlayerEquippedTitleUpdatedEvent':
      return { ...profile, equippedTitle: event.payload.equippedTitle }
  }
}
