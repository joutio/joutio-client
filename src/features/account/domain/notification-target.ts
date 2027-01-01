import type { NotificationItem, NotificationType } from '../types.js'

/**
 * Ce qu'il faut pour annoncer et ouvrir une notification : une ligne de la boîte, le toast poussé (même record) ou un
 * push mobile, qui ne porte ni acteur, ni sujet, ni état de lecture ; il ne nomme un salon que pour un message.
 */
export type NotificationLink = Pick<NotificationItem, 'notificationId' | 'type' | 'sourceId' | 'gameId' | 'expiresAt'> &
  Partial<Pick<NotificationItem, 'actor' | 'topic' | 'read' | 'roomId'>>

/** Onglets de Social (`social.md` § 1). */
export type SocialSection = 'challenges' | 'rooms' | 'players'

/** L'écran qu'ouvre une notification ; chaque app le traduit en route. */
export type NotificationTarget =
  | { kind: 'player'; id: string }
  | { kind: 'social'; section: SocialSection }
  | { kind: 'room'; id: string }
  /** Jouer : ceux qui attendent un adversaire. */
  | { kind: 'quick-match' }
  /** Le chat d'une partie jouée, ouvert par-dessus son résultat. */
  | { kind: 'chat'; gameId: string }
  /** Le signalement d'une question, dans l'atelier (`GET /api/screens/workshop/reports/{reportId}`). */
  | { kind: 'question-report'; reportId: string }
  | { kind: 'topic'; topicId: string }
  /** Pour le staff : le dossier du joueur signalé, que son signalement désigne (`GET /api/admin/screens/user-reports/{reportId}`). */
  | { kind: 'player-report'; reportId: string }
  /** Pour le staff : un contenu notifié comme illicite. */
  | { kind: 'content-notice'; noticeId: string }
  | { kind: 'suspended' }
  /** Informative : marquée lue, rien ne s'ouvre. */
  | { kind: 'none' }
  /** `social` : onglet de Social où retomber, `null` hors invitation. */
  | { kind: 'fallback'; social: SocialSection | null; expired: boolean }

/** Onglet de Social d'une invitation (`notifications.md` § 2) : défi reçu ou relance → Défis. */
const INVITATIONS: Partial<Record<NotificationType, SocialSection>> = {
  CHALLENGE_RECEIVED: 'challenges',
  WIZZ: 'challenges',
}

/**
 * Elle ne fait qu'informer : marquée lue, sans redirection ni chevron. Un défi refusé, ou accepté dont le salon n'attend
 * plus (`roomId` nul) ; un push ne dit rien du salon, il ouvre donc les Salons. Un message dont le salon a fini sans partie.
 */
const informative = ({ type, roomId, gameId }: Pick<NotificationLink, 'type' | 'roomId' | 'gameId'>) =>
  type === 'CHALLENGE_DECLINED' ||
  (type === 'CHALLENGE_ACCEPTED' && roomId === null) ||
  (type === 'CHAT_MESSAGE' && !roomId && !gameId)

/** Vrai si toucher la notification ouvre un écran (chevron de la ligne). */
export const opensScreen = (notice: Pick<NotificationLink, 'type' | 'roomId' | 'gameId'>) => !informative(notice)

const isExpired = (expiresAt: string | null, now: number) => Boolean(expiresAt && Date.parse(expiresAt) <= now)

/** Même destination pour la boîte, les toasts et les push ; aucune URL ne vient du payload. */
export function notificationTarget(notice: NotificationLink, now: number): NotificationTarget {
  const fallback: NotificationTarget = {
    kind: 'fallback',
    social: INVITATIONS[notice.type] ?? null,
    // Seule une invitation expire : un push porte aussi l'échéance de sa livraison, sans rapport avec sa cible.
    expired: notice.type in INVITATIONS && isExpired(notice.expiresAt, now),
  }
  if (informative(notice)) return { kind: 'none' }
  if (fallback.expired) return fallback
  switch (notice.type) {
    case 'CHALLENGE_ACCEPTED':
      return { kind: 'social', section: 'rooms' }
    case 'CHALLENGE_DECLINED':
      return { kind: 'none' }
    case 'FOLLOW':
      return notice.actor ? { kind: 'player', id: notice.actor.playerId } : fallback
    // `sourceId` est le nouveau joueur : son profil naît en même temps que la notification, le toast peut le précéder.
    case 'PLAYER_REGISTERED':
      return { kind: 'player', id: notice.sourceId }
    case 'CHALLENGE_RECEIVED':
      return { kind: 'social', section: 'challenges' }
    case 'WIZZ':
      return { kind: 'room', id: notice.sourceId }
    case 'OPPONENT_WAITING':
      return { kind: 'quick-match' }
    case 'CHAT_MESSAGE':
      if (notice.gameId) return { kind: 'chat', gameId: notice.gameId }
      return notice.roomId ? { kind: 'room', id: notice.roomId } : { kind: 'none' }
    case 'QUESTION_REPORTED':
      return { kind: 'question-report', reportId: notice.sourceId }
    case 'PLAYER_REPORTED':
      return { kind: 'player-report', reportId: notice.sourceId }
    case 'CONTENT_NOTICE_RECEIVED':
      return { kind: 'content-notice', noticeId: notice.sourceId }
    case 'TOPIC_UNPUBLISHED':
      return notice.topic ? { kind: 'topic', topicId: notice.topic.topicId } : fallback
    // `sourceId` est le sujet : un push ne porte pas `topic`.
    case 'TOPIC_MEMBER_ADDED':
      return { kind: 'topic', topicId: notice.sourceId }
    case 'ACCOUNT_SUSPENDED':
      return { kind: 'suspended' }
  }
}

/**
 * Toast à la réception (`toast.md`) : seulement non lue, non expirée, et quand l'app le permet (`visible`). Une revanche
 * passe par sa popup, jamais par un toast.
 */
export function shouldToast(notice: NotificationLink, visible: boolean, now: number): boolean {
  const rematch = notice.type === 'CHALLENGE_RECEIVED' && Boolean(notice.gameId)
  return visible && !notice.read && !isExpired(notice.expiresAt, now) && !rematch
}

/** Une notification n'est annoncée qu'une fois, même relivrée (reconnexion STOMP, push) ; mémoire bornée. */
export function createNotificationDeduplicator(limit = 256) {
  const seen = new Set<string>()
  return (id: string) => {
    if (seen.has(id)) return false
    seen.add(id)
    if (seen.size > limit) seen.delete(seen.values().next().value!)
    return true
  }
}
