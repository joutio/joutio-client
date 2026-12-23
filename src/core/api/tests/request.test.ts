import { describe, expect, it } from 'vitest'
import { fakeHttp } from '../../../testing/joutio.js'
import type { HttpClient } from '../../http.js'
import { pathOf, request } from '../request.js'

describe('request', () => {
  it('remplace les paramètres de chemin par leur valeur encodée', () => {
    expect(pathOf('/api/screens/topics/{topicId}', { topicId: 'a/b' })).toBe('/api/screens/topics/a%2Fb')
  })

  it('refuse un paramètre de chemin manquant', () => {
    expect(() => pathOf('/api/screens/topics/{topicId}', {})).toThrow('topicId')
  })

  it('lit un écran sans corps, les listes en a,b', async () => {
    const http = fakeHttp({ get: () => ({ universes: [] }) })
    await request(http as unknown as HttpClient, 'get', '/api/screens/home/followed', {
      query: { categories: ['ARTS', 'MUSIC'], page: 1 },
    })
    expect(http.get).toHaveBeenCalledWith('/api/screens/home/followed', {
      query: { categories: 'ARTS,MUSIC', page: 1 },
      signal: undefined,
    })
  })

  it("envoie le corps d'une action", async () => {
    const http = fakeHttp()
    await request(http as unknown as HttpClient, 'put', '/api/topics/{topicId}/names/{language}', {
      path: { topicId: 't1', language: 'fr' },
      body: { name: 'Cinéma' },
    })
    expect(http.put).toHaveBeenCalledWith('/api/topics/t1/names/fr', {
      query: undefined,
      body: { name: 'Cinéma' },
      signal: undefined,
    })
  })
})
