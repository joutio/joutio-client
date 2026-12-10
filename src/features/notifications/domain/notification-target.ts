import type { NotificationResponse, PushedNotification } from '../types.js'

/**
 * Ce qu'il faut pour annoncer et ouvrir une notification : une ligne de la boîte, le fait poussé ou un push (où
 * `topicId` et `actorId` peuvent manquer).
 */
export type NotificationLink = Pick<NotificationResponse, 'notificationId' | 'type' | 'gameId' | 'expiresAt'> & {
  sourceId: string | null
} & Partial<Pick<NotificationResponse, 'actorId' | 'topicId' | 'readAt'>>

/** La notification poussée à sa création (`NotificationCreatedEvent`), lue comme une ligne de la boîte : non lue. */
export function noticeOf(pushed: PushedNotification): NotificationResponse {
  const { actor, ...fields } = pushed
  return { ...fields, actorId: actor?.playerId ?? null, readAt: null, version: 0 }
}

/** Onglets de Défis (`defis.md`), Reçus par défaut. */
export type ChallengesTab = 'received' | 'sent' | 'rooms'

/** L'écran qu'ouvre une notification ; chaque app le traduit en route. */
export type NotificationTarget =
  | { kind: 'player'; id: string }
  | { kind: 'challenges'; tab: ChallengesTab }
  | { kind: 'room'; id: string }
  /** Signalements d'un sujet ; `reportId` : la question signalée. */
  | { kind: 'question-reports'; topicId: string; reportId: string | null }
  | { kind: 'topic'; topicId: string }
  | { kind: 'suspended' }
  /** Informative : marquée lue, rien ne s'ouvre. */
  | { kind: 'none' }
  /** `challenges` : onglet de Défis où retomber, `null` hors invitation. */
  | { kind: 'fallback'; challenges: ChallengesTab | null; expired: boolean }

/** Onglet de Défis d'une invitation (`notifications.md` § 2) : défi reçu ou relance → Reçus. */
const INVITATIONS: Partial<Record<string, ChallengesTab>> = {
  CHALLENGE_RECEIVED: 'received',
  WIZZ: 'received',
}

/** Défi accepté et défi refusé ne font qu'informer : marquées lues, sans redirection ni chevron. */
const INFORMATIVE = new Set<string>(['ROOM_ACCEPTED', 'CHALLENGE_DECLINED'])

/** Vrai si toucher la notification ouvre un écran (chevron de la ligne). */
export const opensScreen = (type: string) => !INFORMATIVE.has(type)

const isExpired = (expiresAt: string | null, now: number) => Boolean(expiresAt && Date.parse(expiresAt) <= now)

/** Même destination pour la boîte, les toasts et les push ; aucune URL ne vient du payload. */
export function notificationTarget(notice: NotificationLink, now: number): NotificationTarget {
  const fallback: NotificationTarget = {
    kind: 'fallback',
    challenges: INVITATIONS[notice.type] ?? null,
    expired: isExpired(notice.expiresAt, now),
  }
  if (INFORMATIVE.has(notice.type)) return { kind: 'none' }
  if (fallback.expired) return fallback
  switch (notice.type) {
    case 'FOLLOW':
      return notice.actorId ? { kind: 'player', id: notice.actorId } : fallback
    case 'CHALLENGE_RECEIVED':
      return { kind: 'challenges', tab: 'received' }
    case 'WIZZ':
      return notice.sourceId ? { kind: 'room', id: notice.sourceId } : fallback
    case 'QUESTION_REPORTED':
      return notice.topicId
        ? { kind: 'question-reports', topicId: notice.topicId, reportId: notice.sourceId }
        : fallback
    case 'TOPIC_UNPUBLISHED':
      return notice.topicId ? { kind: 'topic', topicId: notice.topicId } : fallback
    case 'ACCOUNT_SUSPENDED':
      return { kind: 'suspended' }
    default:
      return fallback
  }
}

/**
 * Toast à la réception (`toast.md`) : seulement non lue, non expirée, et quand l'app le permet (`visible`). Une revanche
 * passe par sa popup, jamais par un toast.
 */
export function shouldToast(notice: NotificationLink, visible: boolean, now: number): boolean {
  const rematch = notice.type === 'CHALLENGE_RECEIVED' && Boolean(notice.gameId)
  return visible && !notice.readAt && !isExpired(notice.expiresAt, now) && !rematch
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
