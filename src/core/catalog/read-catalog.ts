import type { AbortSignalLike, HttpClient, HttpQuery } from '../http.js'
import type { ReadName, ReadParams, ReadResult } from './catalog.js'

/** Une liste part séparée par des virgules ; un paramètre absent n'est pas envoyé. */
const queryOf = (params: object): HttpQuery =>
  Object.fromEntries(
    Object.entries(params).map(([name, value]) => [name, Array.isArray(value) ? value.join(',') : value]),
  ) as HttpQuery

/**
 * Une lecture ponctuelle du catalogue (`GET /api/queries/<nom>?…`), typée par le contrat : la seule façon de lire hors
 * des ressources vivantes. La feature la range sous sa clé TanStack.
 */
export function readCatalog<N extends ReadName>(
  http: HttpClient,
  name: N,
  params: ReadParams<N>,
  signal?: AbortSignalLike,
): Promise<ReadResult<N>> {
  return http.get<ReadResult<N>>(`/api/queries/${name}`, { query: queryOf(params), signal })
}
