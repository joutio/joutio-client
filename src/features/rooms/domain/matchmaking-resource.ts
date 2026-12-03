import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Le ticket d'appariement tel que matchmaking le sert (`matchmaking`). */
export type MatchmakingResponse = QueryPayload<'matchmaking'>
/** Un événement du ticket (`type` : le nom de l'événement du domaine), poussé après la valeur. */
export type MatchmakingEvent = QueryEventOf<'matchmaking'>

/**
 * Le ticket après `event` : la même application que `Matchmaking.apply` côté serveur. Un ticket apparié passe en
 * `COMPLETED`, avec sa salle et son adversaire. La purge ne suit qu'un état terminal, que l'écran garde.
 */
export function onMatchmakingEvent(ticket: MatchmakingResponse, event: MatchmakingEvent): MatchmakingResponse {
  switch (event.type) {
    case 'MatchmakingStartedEvent':
    case 'MatchmakingPurgedEvent':
      return ticket
    case 'MatchmakingMatchedEvent': {
      const { opponentId, roomId, vsBot, matchedAt } = event.payload
      return { ...ticket, status: 'COMPLETED', opponentId, roomId: roomId ?? null, vsBot, updatedAt: matchedAt }
    }
    case 'MatchmakingCancelledEvent':
      return { ...ticket, status: 'CANCELLED', updatedAt: event.payload.cancelledAt }
    case 'MatchmakingFailedEvent':
      return { ...ticket, status: 'FAILED', updatedAt: event.payload.failedAt }
    case 'MatchmakingExpiredEvent':
      return { ...ticket, status: 'EXPIRED', updatedAt: event.payload.expiredAt }
  }
}
