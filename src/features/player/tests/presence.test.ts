import { describe, expect, it } from 'vitest'
import { translate, type MessageKey } from '../../../core/i18n/index.js'
import { presenceDot, presenceLine, presenceSub } from '../domain/presence.js'

const t = (key: MessageKey, params?: Record<string, string | number>) => translate('fr', key, params)
const now = Date.parse('2026-12-30T12:00:00Z')
const seen = (lastSeenAt: string | null) => ({ presence: 'OFFLINE' as const, lastSeenAt })

describe('présence', () => {
  it('dit sur une ligne quand un absent a été vu, comme sur sa fiche', () => {
    expect(presenceSub(seen('2026-12-30T10:00:00Z'), t, now)).toBe('Il y a 2 h')
    expect(presenceSub(seen('2026-12-29T10:00:00Z'), t, now)).toBe('Hier')
    expect(presenceLine(seen('2026-12-30T10:00:00Z'), t, now)).toBe('Dernière présence il y a 2 h')
  })

  it("dit « Hors ligne » de celui qui n'a jamais été vu", () => {
    expect(presenceSub(seen(null), t, now)).toBe('Hors ligne')
    expect(presenceLine(seen(null), t, now)).toBe('Hors ligne')
  })

  it('dit ce que fait un joueur présent, un salon étant en ligne', () => {
    const inRoom = { presence: 'IN_ROOM' as const, lastSeenAt: null }
    expect(presenceSub(inRoom, t, now)).toBe('Dans un salon')
    expect(presenceDot('IN_ROOM')).toBe('online')
  })
})
