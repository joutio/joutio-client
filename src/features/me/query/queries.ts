import { READ_ON_OPEN } from '../../../core/query/client.js'
import { queryOptions, skipToken } from '@tanstack/react-query'
import type { HttpClient } from '../../../core/http.js'
import { checkPseudonymAvailability, getAccountPolicy, getBlockedPlayers } from '../services/me-query.service.js'
import { meKeys } from './keys.js'

export const meQueries = {
  blocked: (http: HttpClient) =>
    queryOptions({
      queryKey: meKeys.blocked(),
      queryFn: ({ signal }) => getBlockedPlayers(http, signal),
      ...READ_ON_OPEN,
    }),
  /** Règles du compte en vigueur : fixées par la configuration d'identity, lues une fois par session. */
  accountPolicy: (http: HttpClient) =>
    queryOptions({
      queryKey: meKeys.accountPolicy(),
      queryFn: ({ signal }) => getAccountPolicy(http, signal),
      staleTime: Infinity,
    }),
  /** La saisie vide ne déclenche rien. */
  pseudonymAvailability: (http: HttpClient, value: string) =>
    queryOptions({
      queryKey: meKeys.pseudonymAvailability(value),
      queryFn: value ? ({ signal }) => checkPseudonymAvailability(http, value, signal) : skipToken,
    }),
}
