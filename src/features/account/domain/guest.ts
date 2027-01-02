import type { MessageKey } from '../../../core/i18n/translate.js'

/** Ce qu'un invité voulait faire quand son compte lui est demandé : le titre de la page de connexion. */
export type GuestReason = 'play' | 'follow' | 'keep' | 'social' | 'profile'

export const GUEST_REASONS: Readonly<Record<GuestReason, { title: MessageKey; text: MessageKey }>> = {
  play: { title: 'guest.reason.play', text: 'guest.reason.play.text' },
  follow: { title: 'guest.reason.follow', text: 'guest.reason.follow.text' },
  keep: { title: 'guest.reason.keep', text: 'guest.reason.keep.text' },
  social: { title: 'guest.reason.social', text: 'guest.reason.social.text' },
  profile: { title: 'guest.reason.profile', text: 'guest.reason.profile.text' },
}

/** La raison portée par une route ; une valeur inconnue donne la plus générale. */
export const guestReasonOf = (value: string | null | undefined): GuestReason =>
  value && Object.hasOwn(GUEST_REASONS, value) ? (value as GuestReason) : 'profile'
