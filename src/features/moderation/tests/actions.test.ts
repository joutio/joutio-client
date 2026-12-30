// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import {
  useClosePlayerReports,
  useDecideContentNotice,
  useDeleteStaffMedia,
  useGrantPremium,
  usePurgeStaffMedia,
  useReinstatePlayer,
  useRevokePremium,
  useSuspendPlayer,
} from '../actions.js'
import {
  closePlayerReportsSchema,
  grantPremiumSchema,
  PREMIUM_DURATIONS,
  suspendPlayerSchema,
  SUSPENSION_DURATIONS,
} from '../schema.js'

const suspension = { reason: 'CHEATING', duration: 'WEEK', note: '', closeReports: true } as const

describe('décisions sur un joueur', () => {
  it('suspend, puis clôt ses signalements avec la même note', async () => {
    const put = vi.fn(() => Promise.resolve(undefined))
    const { result } = renderWithJoutio(() => useSuspendPlayer('u1'), { http: fakeHttp({ put }) })
    await expect(result.current({ ...suspension, note: 'Vu' })).resolves.toEqual({ reportsLeft: false })
    expect(put.mock.calls).toMatchObject([
      ['/api/admin/users/u1/suspension', { body: { reason: 'CHEATING', note: 'Vu', durationHours: 168 } }],
      ['/api/admin/users/u1/reports/closure', { body: { outcome: 'RESOLVED', note: 'Vu' } }],
    ])
  })

  it('dit que les signalements restent quand seule leur clôture échoue', async () => {
    const put = vi.fn((path: string) =>
      path.endsWith('closure') ? Promise.reject(new Error('500')) : Promise.resolve(undefined),
    )
    const { result } = renderWithJoutio(() => useSuspendPlayer('u1'), { http: fakeHttp({ put }) })
    await expect(result.current(suspension)).resolves.toEqual({ reportsLeft: true })
  })

  it('rejette et ne clôt rien quand la suspension est refusée', async () => {
    const put = vi.fn(() => Promise.reject(new Error('400')))
    const { result } = renderWithJoutio(() => useSuspendPlayer('u1'), { http: fakeHttp({ put }) })
    await expect(result.current(suspension)).rejects.toThrow('400')
    expect(put).toHaveBeenCalledTimes(1)
  })

  it('clôt un signalement seul, ou tous', async () => {
    const put = vi.fn(() => Promise.resolve(undefined))
    const http = fakeHttp({ put })
    const one = renderWithJoutio(() => useClosePlayerReports('u1', { threadId: 't1', reportId: 'r1' }), { http })
    await one.result.current({ outcome: 'DISMISSED', note: '' })
    const all = renderWithJoutio(() => useClosePlayerReports('u1'), { http })
    await all.result.current({ outcome: 'DISMISSED', note: '' })
    const back = renderWithJoutio(() => useReinstatePlayer('u1'), { http })
    await back.result.current({ note: '' })
    expect(put.mock.calls).toMatchObject([
      ['/api/admin/user-report-threads/t1/reports/r1/resolution', { body: { resolution: 'DISMISSED', note: null } }],
      ['/api/admin/users/u1/reports/closure', { body: { outcome: 'DISMISSED', note: null } }],
      ['/api/admin/users/u1/reinstatement', { body: { note: null } }],
    ])
  })

  it('exige un motif, une durée et une issue ; la note reste facultative', () => {
    expect(suspendPlayerSchema.safeParse(suspension).success).toBe(true)
    expect(suspendPlayerSchema.safeParse({ ...suspension, reason: undefined }).success).toBe(false)
    expect(suspendPlayerSchema.safeParse({ ...suspension, duration: undefined }).success).toBe(false)
    expect(closePlayerReportsSchema.safeParse({ note: '' }).success).toBe(false)
    expect(closePlayerReportsSchema.safeParse({ outcome: 'RESOLVED', note: 'x'.repeat(501) }).success).toBe(false)
  })

  it('propose toutes les durées que le schéma accepte', () => {
    for (const { value } of SUSPENSION_DURATIONS)
      expect(suspendPlayerSchema.safeParse({ ...suspension, duration: value }).success).toBe(true)
  })

  it('donne Premium pour une durée ou sans limite, puis le retire avec une note', async () => {
    const put = vi.fn(() => Promise.resolve(undefined))
    const http = fakeHttp({ put })
    const grant = renderWithJoutio(() => useGrantPremium('u1'), { http })
    await grant.result.current({ duration: 'DAYS_90' })
    await grant.result.current({ duration: 'FOREVER' })
    const revoke = renderWithJoutio(() => useRevokePremium('u1'), { http })
    await revoke.result.current({ note: 'Fin du test' })
    expect(put.mock.calls).toMatchObject([
      ['/api/admin/users/u1/premium', { body: { durationDays: 90 } }],
      ['/api/admin/users/u1/premium', { body: { durationDays: null } }],
      ['/api/admin/users/u1/premium/revocation', { body: { note: 'Fin du test' } }],
    ])
  })

  it('exige une durée de Premium, et accepte toutes celles qu’elle propose', () => {
    expect(grantPremiumSchema.safeParse({}).success).toBe(false)
    for (const { value } of PREMIUM_DURATIONS)
      expect(grantPremiumSchema.safeParse({ duration: value }).success).toBe(true)
  })
})

it("décide d'un contenu notifié", async () => {
  const post = vi.fn(() => Promise.resolve(undefined))
  const { result } = renderWithJoutio(() => useDecideContentNotice('n1'), { http: fakeHttp({ post }) })
  await result.current({ decision: 'REJECTED', reason: 'Rien' })
  expect(post.mock.calls).toMatchObject([
    ['/api/admin/content-notices/n1/decision', { body: { decision: 'REJECTED', reason: 'Rien' } }],
  ])
})

describe('purge des images', () => {
  it('purge, et rend ce qui a été supprimé', async () => {
    const purged = { deletedObjects: 2, deletedAssets: 3, skippedReferenced: 0 }
    const post = vi.fn(() => Promise.resolve(purged))
    const { result } = renderWithJoutio(() => usePurgeStaffMedia(), { http: fakeHttp({ post }) })
    await expect(result.current.mutateAsync()).resolves.toEqual(purged)
    expect(post).toHaveBeenCalledExactlyOnceWith('/api/admin/media/purge-orphans', expect.anything())
  })
})

describe('suppression d’une image', () => {
  const referenced = { type: 'urn:joutio:bff:media:referenced', status: 409 }

  it('dit qu’une image affichée demande un second accord, puis l’efface avec `force`', async () => {
    const remove = vi.fn((_path: string, options?: { query?: unknown }) =>
      String((options?.query as { force?: unknown }).force) === 'true'
        ? Promise.resolve(undefined)
        : Promise.reject(referenced),
    )
    const { result } = renderWithJoutio(() => useDeleteStaffMedia('uploads/a.jpg'), {
      http: fakeHttp({ delete: remove }),
    })
    await expect(result.current()).resolves.toBe('referenced')
    await expect(result.current({ force: true })).resolves.toBe('deleted')
  })

  it('rejette tout autre refus', async () => {
    const remove = vi.fn(() => Promise.reject(new Error('404')))
    const { result } = renderWithJoutio(() => useDeleteStaffMedia('uploads/a.jpg'), {
      http: fakeHttp({ delete: remove }),
    })
    await expect(result.current()).rejects.toThrow('404')
  })
})
