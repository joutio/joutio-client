import type { Translator } from '../../../core/i18n/translate.js'
import type { PlayerRowItem, Presence } from '../types.js'

/** Dernière présence relative : « il y a 2 h », « hier », « il y a 3 j »… */
export function relativeSeen(lastSeenAt: string, t: Translator, now = Date.now()): string {
  const minutes = Math.max(1, Math.round((now - Date.parse(lastSeenAt)) / 60_000))
  if (minutes < 60) return t('presence.minutes', { count: minutes })
  const hours = Math.round(minutes / 60)
  if (hours < 24) return t('presence.hours', { count: hours })
  const days = Math.round(hours / 24)
  if (days === 1) return t('presence.yesterday')
  if (days < 7) return t('presence.days', { count: days })
  const weeks = Math.round(days / 7)
  if (weeks < 5) return t('presence.weeks', { count: weeks })
  return t('presence.months', { count: Math.max(1, Math.round(days / 30)) })
}

/** Point de présence d'un avatar : en ligne (un salon compris), en partie, hors ligne. */
export function presenceDot(presence: Presence): 'online' | 'ingame' | 'offline' {
  if (presence === 'IN_GAME') return 'ingame'
  return presence === 'OFFLINE' ? 'offline' : 'online'
}

/** Les `count` premiers joueurs libres de jouer tout de suite : en ligne, ni en partie ni dans un salon. */
export const onlinePlayers = (players: readonly PlayerRowItem[], count: number) =>
  players.filter(({ presence }) => presence === 'ONLINE').slice(0, count)

type Seen = Pick<PlayerRowItem, 'presence' | 'lastSeenAt'>

function line({ presence, lastSeenAt }: Seen, seen: (when: string) => string, t: Translator, now?: number): string {
  if (presence === 'ONLINE') return t('presence.online')
  if (presence === 'IN_ROOM') return t('presence.inRoom')
  if (presence === 'IN_GAME') return t('presence.inGame')
  return lastSeenAt ? seen(relativeSeen(lastSeenAt, t, now)) : t('presence.offline')
}

/** Sous-titre d'une ligne de joueur : « En ligne », « Dans un salon », « En partie », « Il y a 2 h », ou « Hors ligne » s'il n'a jamais été vu. */
export const presenceSub = (item: Seen, t: Translator, now?: number) =>
  line(item, (when) => when.charAt(0).toUpperCase() + when.slice(1), t, now)

/** Ligne de la fiche joueur, qui a la place de le dire en entier : « Dernière présence il y a 2 h ». */
export const presenceLine = (item: Seen, t: Translator, now?: number) =>
  line(item, (when) => t('presence.seen', { when }), t, now)
