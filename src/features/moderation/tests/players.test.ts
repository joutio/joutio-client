import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import {
  moderationPlayerFilterCount,
  moderationPlayerQuery,
  moderationPlayerSummary,
  NO_MODERATION_PLAYER_FILTER,
  playerReasonCountLabel,
  playerReportCard,
  premiumRevocationText,
  premiumRow,
  staffPlayerName,
  staffUntil,
  suspensionRow,
  togglePlayerReason,
  type ModerationPlayerFilter,
} from '../domain/players.js'
import type { AdminUserReportItem, AdminUserRow, UserPremium, UserSuspension } from '../types.js'

const t: Translator = (key, values) => translate('fr', key, values)
const now = new Date(2026, 11, 29, 9)
const at = (day: number, month = 12, year = 2026) => new Date(year, month - 1, day, 22).toISOString()

const account = {
  status: 'ACTIVE',
  email: 'sofia@exemple.fr',
} as AdminUserRow['account']

describe('filtres des joueurs', () => {
  const filter = (change: Partial<ModerationPlayerFilter>) => ({ ...NO_MODERATION_PLAYER_FILTER, ...change })

  it('ne demande rien au départ, puis cumule tout', () => {
    expect(moderationPlayerQuery(NO_MODERATION_PLAYER_FILTER)).toEqual({})
    expect(
      moderationPlayerQuery({
        reports: 'open',
        reasons: ['CHEATING', 'SPAM'],
        state: 'suspended',
        premium: true,
        staff: true,
      }),
    ).toEqual({ reports: 'OPEN', reasons: ['CHEATING', 'SPAM'], status: 'SUSPENDED', premium: true, staff: true })
  })

  it('compte chaque motif choisi', () => {
    expect(moderationPlayerFilterCount(NO_MODERATION_PLAYER_FILTER)).toBe(0)
    expect(moderationPlayerFilterCount(filter({ reasons: ['CHEATING', 'SPAM'], premium: true, staff: true }))).toBe(4)
  })

  it('ajoute un motif, puis le retire', () => {
    expect(togglePlayerReason([], 'SPAM')).toEqual(['SPAM'])
    expect(togglePlayerReason(['CHEATING', 'SPAM'], 'SPAM')).toEqual(['CHEATING'])
  })
})

describe('ligne d’un joueur', () => {
  it("dit l'adresse, après une suspension", () => {
    expect(moderationPlayerSummary(account, t)).toBe('sofia@exemple.fr')
    expect(moderationPlayerSummary({ ...account, status: 'SUSPENDED' }, t)).toBe('Suspendu · sofia@exemple.fr')
    expect(moderationPlayerSummary({ ...account, staff: true }, t)).toBe('Staff · sofia@exemple.fr')
  })

  it('nomme aussi un compte sans profil', () => {
    expect(staffPlayerName('ACTIVE', 'Sofia', t)).toBe('Sofia')
    expect(staffPlayerName('ACTIVE', undefined, t)).toBe('Sans pseudonyme')
    expect(staffPlayerName('DELETED', undefined, t)).toBe('Compte supprimé')
  })
})

describe('carte d’un signalement', () => {
  const report = {
    reasons: ['CHEATING', 'SPAM'],
    comment: null,
    context: 'GAME',
    snapshot: 'Sofia',
    status: 'OPEN',
    createdAt: at(28),
    resolutionNote: null,
  } as unknown as AdminUserReportItem['report']
  const card = (change: Partial<typeof report>) =>
    playerReportCard({ report: { ...report, ...change } }, 'Sofia', t, 'fr', now)

  it('dit le motif, la provenance et le jour', () => {
    expect(card({})).toEqual({
      reasons: ['Triche', 'Spam'],
      comment: undefined,
      note: undefined,
      outcome: undefined,
      context: 'Pendant une partie · Hier',
    })
    expect(card({ context: 'PROFILE', createdAt: at(29) }).context).toBe("Depuis son profil · Aujourd'hui")
    expect(card({ createdAt: at(3, 11) }).context).toBe('Pendant une partie · 3 nov.')
    expect(card({ createdAt: at(3, 11, 2025) }).context).toBe('Pendant une partie · 3 nov. 2025')
  })

  it("rappelle le pseudonyme d'alors, s'il a changé, et la note de sa décision", () => {
    expect(card({ snapshot: 'Terreur', status: 'RESOLVED', resolutionNote: 'Renommé.' })).toMatchObject({
      note: "Pseudonyme d'alors : Terreur · Renommé.",
      outcome: 'Traité',
    })
    expect(card({ snapshot: '', status: 'DISMISSED' })).toMatchObject({ note: undefined, outcome: 'Sans suite' })
  })
})

describe('dossier d’un joueur', () => {
  const suspension = {
    suspensionId: 's1',
    reason: 'CHEATING',
    note: 'Vu en partie.',
    suspendedAt: at(1),
    suspendedUntil: at(20),
    reinstatedAt: null,
    reinstatementNote: null,
  } as UserSuspension
  const premium = {
    premiumId: 'p1',
    source: 'MANUAL',
    grantedAt: at(2),
    premiumUntil: null,
    revokedAt: null,
    revocationNote: null,
  } as UserPremium

  it('résume un motif et son nombre', () => {
    expect(playerReasonCountLabel({ reason: 'CHEATING', count: 64 }, t, 'fr')).toBe('Triche · 64')
  })

  it('donne la durée réelle : une levée ou un retrait passe avant l’échéance', () => {
    expect(suspensionRow(suspension, t, 'fr')).toEqual({
      id: 's1',
      label: 'Triche',
      sub: 'Du 1 déc. 2026 au 20 déc. 2026 · Vu en partie.',
    })
    expect(
      suspensionRow({ ...suspension, note: null, reinstatedAt: at(5), reinstatementNote: 'Erreur.' }, t, 'fr').sub,
    ).toBe('Du 1 déc. 2026 au 5 déc. 2026 · Erreur.')
    expect(premiumRow(premium, t, 'fr')).toEqual({
      id: 'p1',
      label: 'Donné par le staff',
      sub: 'Depuis le 2 déc. 2026',
    })
    expect(premiumRow({ ...premium, premiumUntil: at(30), revokedAt: at(9) }, t, 'fr').sub).toBe(
      'Du 2 déc. 2026 au 9 déc. 2026',
    )
  })

  it("rappelle l'échéance du droit retiré", () => {
    expect(premiumRevocationText({ premiumUntil: at(5, 1, 2027) }, t, 'fr')).toMatch(
      /^Son droit \(jusqu'au 5 janv. 2027\)/,
    )
    expect(premiumRevocationText(premium, t, 'fr')).toMatch(/^Son droit \(sans limite\)/)
  })

  it('dit une échéance, ou son absence', () => {
    expect(staffUntil(at(5, 1, 2027), t, 'fr')).toBe("Jusqu'au 5 janv. 2027")
    expect(staffUntil(null, t, 'fr')).toBe('Sans limite')
  })
})
