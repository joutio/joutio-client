// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { useClosePlayerReports, useReinstatePlayer, useSuspendPlayer } from '../actions.js'
import { closePlayerReportsSchema, suspendPlayerSchema, SUSPENSION_DURATIONS } from '../schema.js'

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
})
