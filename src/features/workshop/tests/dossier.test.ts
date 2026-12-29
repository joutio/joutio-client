import { describe, expect, it } from 'vitest'
import type { StaffQuestionScreen } from '../../moderation/types.js'
import { staffDossier, teamDossier } from '../domain/reports.js'
import type { QuestionReportsScreen } from '../types.js'

describe('dossier d’une question', () => {
  it("l'équipe lit les signalements ouverts, sans auteur", () => {
    const open = [{ reportId: 'r1' }]
    const dossier = teamDossier({ suspended: true, open } as unknown as QuestionReportsScreen)
    expect(dossier).toMatchObject({ status: 'SUSPENDED', open: 1, reports: open })
    expect(dossier.reports[0]?.reporter).toBeUndefined()
  })

  it('le staff les lit tous et sait combien restent ouverts', () => {
    const reports = [
      { reportId: 'r1', status: 'OPEN', reporter: null },
      { reportId: 'r2', status: 'DISMISSED', reporter: null },
    ]
    const dossier = staffDossier({ status: 'ARCHIVED', reports } as unknown as StaffQuestionScreen)
    expect(dossier).toMatchObject({ status: 'ARCHIVED', open: 1, reports })
  })
})
