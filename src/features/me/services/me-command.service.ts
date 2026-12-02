import type { AbortSignalLike, HttpClient } from '../../../core/http.js'

/** `POST /api/me/deletion-code` : demande du code de suppression, envoyé par e-mail (hors catalogue). */
export async function requestDeletionCode(http: HttpClient, signal?: AbortSignalLike): Promise<void> {
  return http.post<void>('/api/me/deletion-code', { signal })
}
