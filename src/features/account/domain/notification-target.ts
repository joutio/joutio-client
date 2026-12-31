import type { NotificationItem, NotificationType } from '../types.js'

/**
 * Ce qu'il faut pour annoncer et ouvrir une notification : une ligne de la boîte, le toast poussé (même record) ou un
 * push mobile, qui ne porte ni acteur, ni sujet, ni état de lecture, ni salon.
 */
export type NotificationLink = Pick<NotificationItem, 'notificationId' | 'type' | 'sourceId' | 'gameId' | 'expiresAt'> &
  Partial<Pick<NotificationItem, 'actor' | 'topic' | 'read' | 'roomId'>>

/** Onglets de Défis (`defis.md`), Reçus par défaut. */
export type ChallengesTab = 'received' | 'sent' | 'rooms'

/** L'écran qu'ouvre une notification ; chaque app le traduit en route. */
export type NotificationTarget =
  | { kind: 'player'; id: string }
  | { kind: 'challenges'; tab: ChallengesTab }
  | { kind: 'room'; id: string }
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
  /** `challenges` : onglet de Défis où retomber, `null` hors invitation. */
  | { kind: 'fallback'; challenges: ChallengesTab | null; expired: boolean }

/** Onglet de Défis d'une invitation (`notifications.md` § 2) : défi reçu ou relance → Reçus. */
const INVITATIONS: Partial<Record<NotificationType, ChallengesTab>> = {
  CHALLENGE_RECEIVED: 'received',
  WIZZ: 'received',
}

/**
 * Elle ne fait qu'informer : marquée lue, sans redirection ni chevron. Un défi refusé, ou accepté dont le salon n'attend
 * plus (`roomId` nul) ; un push ne dit rien du salon, il ouvre donc les Salons.
 */
const informative = ({ type, roomId }: Pick<NotificationLink, 'type' | 'roomId'>) =>
  type === 'CHALLENGE_DECLINED' || (type === 'CHALLENGE_ACCEPTED' && roomId === null)

/** Vrai si toucher la notification ouvre un écran (chevron de la ligne). */
export const opensScreen = (notice: Pick<NotificationLink, 'type' | 'roomId'>) => !informative(notice)

const isExpired = (expiresAt: string | null, now: number) => Boolean(expiresAt && Date.parse(expiresAt) <= now)

/** Même destination pour la boîte, les toasts et les push ; aucune URL ne vient du payload. */
export function notificationTarget(notice: NotificationLink, now: number): NotificationTarget {
  const fallback: NotificationTarget = {
    kind: 'fallback',
    challenges: INVITATIONS[notice.type] ?? null,
    // Seule une invitation expire : un push porte aussi l'échéance de sa livraison, sans rapport avec sa cible.
    expired: notice.type in INVITATIONS && isExpired(notice.expiresAt, now),
  }
  if (informative(notice)) return { kind: 'none' }
  if (fallback.expired) return fallback
  switch (notice.type) {
    case 'CHALLENGE_ACCEPTED':
      return { kind: 'challenges', tab: 'rooms' }
    case 'CHALLENGE_DECLINED':
      return { kind: 'none' }
    case 'FOLLOW':
      return notice.actor ? { kind: 'player', id: notice.actor.playerId } : fallback
    case 'CHALLENGE_RECEIVED':
      return { kind: 'challenges', tab: 'received' }
    case 'WIZZ':
      return { kind: 'room', id: notice.sourceId }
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
