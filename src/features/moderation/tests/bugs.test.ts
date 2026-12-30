import { describe, expect, it } from 'vitest'
import { translate, type MessageKey } from '../../../core/i18n/index.js'
import { bugContext, bugState, bugSummary } from '../domain/bugs.js'
import type { BugReportScreen } from '../types.js'

const t = (key: MessageKey, params?: Record<string, string | number>) => translate('fr', key, params)
const now = new Date('2026-12-30T12:00:00Z')
const bug: BugReportScreen = {
  bugId: 'b1',
  description: 'Le bouton Jouer ne répond plus.',
  screenshotUrl: null,
  platform: 'ANDROID',
  appVersion: '0.42.0',
  clientVersion: null,
  serverVersion: '0.2.0',
  device: null,
  reporter: null,
  email: null,
  receivedAt: '2026-12-29T12:00:00Z',
  closedAt: null,
  actions: ['CLOSE'],
}

describe('bugs signalés', () => {
  it("résume un bug par l'app, sa version et sa date", () => {
    expect(bugSummary({ ...bug, screenshot: false }, t, 'fr', now)).toBe('App Android 0.42.0 · Hier')
    expect(bugSummary({ ...bug, screenshot: false, platform: 'SITE', appVersion: null }, t, 'fr', now)).toBe(
      'Site public · Hier',
    )
  })

  it('dit quand il a été reçu, puis traité', () => {
    expect(bugState(bug, t, 'fr', now)).toBe('Reçu · Hier')
    expect(bugState({ ...bug, closedAt: '2026-12-30T11:00:00Z' }, t, 'fr', now)).toBe("Traité · Aujourd'hui")
  })

  it("ne montre que ce que l'app savait", () => {
    expect(bugContext(bug).map(({ label }) => label)).toEqual(['help.appVersion', 'help.serverVersion'])
  })
})
