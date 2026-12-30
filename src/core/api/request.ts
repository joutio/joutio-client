import { segment, type HttpClient, type HttpQuery } from '../http.js'
import type { ApiOptions, ApiPath, ApiResponse, HttpMethod } from './types.js'

type QueryValue = string | number | boolean | readonly (string | number | boolean)[] | null | undefined

/** Une liste s'écrit `a,b`, comme le serveur la lie. */
function queryOf(query: Record<string, QueryValue> | undefined): HttpQuery | undefined {
  if (!query) return undefined
  return Object.fromEntries(
    Object.entries(query).map(([name, value]) => [
      name,
      Array.isArray(value) ? value.join(',') : (value as HttpQuery[string]),
    ]),
  )
}

/** Le chemin du contrat, ses `{paramètres}` remplacés par leur valeur encodée. */
export function pathOf(path: string, parameters: Record<string, string | number> | undefined): string {
  return path.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = parameters?.[name]
    if (value === undefined) throw new Error(`Paramètre de chemin manquant : ${name} (${path})`)
    return segment(String(value))
  })
}

/** Appelle une opération du contrat par le `HttpClient` de l'app. */
export function request<M extends HttpMethod, P extends ApiPath<M>>(
  http: HttpClient,
  method: M,
  path: P,
  options: ApiOptions<M, P>,
): Promise<ApiResponse<M, P>> {
  const {
    path: parameters,
    query,
    body,
    signal,
  } = options as {
    path?: Record<string, string | number>
    query?: Record<string, QueryValue>
    body?: unknown
    signal?: ApiOptions<M, P>['signal']
  }
  const url = pathOf(path, parameters)
  return method === 'get'
    ? http.get<ApiResponse<M, P>>(url, { query: queryOf(query), signal })
    : http[method]<ApiResponse<M, P>>(url, { query: queryOf(query), body, signal })
}
