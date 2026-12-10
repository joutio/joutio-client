import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Le ticket d'appariement tel que matchmaking le sert (`matchmaking`). */
export type MatchmakingResponse = QueryPayload<'matchmaking'>
