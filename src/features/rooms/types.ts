import type { RoomResponse } from './domain/room-resource.js'

export type { RoomResponse } from './domain/room-resource.js'
export type { MatchmakingResponse } from './domain/matchmaking-resource.js'

/**
 * Statut serveur d'une salle (enum backend `RoomStatus`) : invitation, attente, avancement de la préparation, fin. Un
 * défi est une salle `INVITED` (l'invité accepte ou refuse).
 */
export type RoomStatus =
  | 'INVITED'
  | 'WAITING_PLAYERS'
  | 'FETCHING_PLAYERS'
  | 'FETCHING_PLAYED_QUESTIONS'
  | 'FETCHING_QUESTIONS'
  | 'CREATING_GAME'
  | 'GAME_CREATED'
  | 'COMPLETED'
  | 'DECLINED'
  | 'CANCELLED'
  | 'EXPIRED'
  | 'FAILED'

/** Sections de l'onglet Défis (`defis.md`). */
export interface DefisSections {
  /** Défis reçus en attente de ma réponse, les plus proches de l'échéance d'abord. */
  received: RoomResponse[]
  /** Défis envoyés en attente de la réponse de l'invité. */
  sent: RoomResponse[]
  /** Salles qui attendent les joueurs : défis acceptés, salons partagés, appariements. Jamais le bot. */
  waiting: RoomResponse[]
}

/** Refus d'entrée dans une salle, poussé sur `/user/queue/room-presence`. */
export type JoinRefusal = 'FULL' | 'NOT_INVITED' | 'UNAVAILABLE' | 'GONE'

/**
 * Catégorie d'échec d'une salle, dérivée du motif serveur pour choisir le message affiché.
 */
export type RoomFailureKind = 'language' | 'topic' | 'timeout' | 'unknown'

/** État de relance du viewer dans la salle : disponibilité et fin de cadence éventuelle (epoch ms). */
export interface ReminderState {
  /** Peut appeler maintenant (salle nominative, adversaire humain absent, cadence écoulée). */
  available: boolean
  /** Fin de la cadence du viewer ; `null` quand aucune relance récente ne la déclenche. */
  cooldownEndsAt: number | null
}

/** `POST /api/rooms` : salon partagé par lien. */
/** `POST /api/rooms/challenge` : défi, ou revanche quand `gameId` (partie terminée d'origine) est présent. */
/** `POST /api/rooms/bot` : salle d'entraînement contre le bot. */
