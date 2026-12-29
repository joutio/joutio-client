import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import { staffDossier, teamDossier } from '../../workshop/domain/reports.js'
import type { QuestionReportsScreen } from '../../workshop/types.js'
import { moderationQuestionSummary, moderationQueue } from '../domain/questions.js'
import type { StaffQuestionItem, StaffQuestionScreen } from '../types.js'

const t: Translator = (key, values) => translate('fr', key, values)
const question = { status: 'APPROVED', openReports: 1, reports: 4, topic: { name: 'Rois de France' } } as const

describe('moderationQuestionSummary', () => {
  it('compte les signalements ouverts, puis tous une fois la question traitée', () => {
    expect(moderationQuestionSummary(question, t)).toBe('1 signalement · Rois de France')
    expect(moderationQuestionSummary({ ...question, openReports: 0 }, t)).toBe('4 signalements · Rois de France')
  })

  it("dit qu'une question n'est plus en jeu", () => {
    expect(moderationQuestionSummary({ ...question, status: 'SUSPENDED' }, t)).toBe(
      'Suspendue · 1 signalement · Rois de France',
    )
    expect(moderationQuestionSummary({ ...question, status: 'ARCHIVED' }, t)).toBe(
      'Archivée · 1 signalement · Rois de France',
    )
  })
})

describe('moderationQueue', () => {
  const page = (pageNumber: number, ...ids: string[]) => ({
    content: ids.map((questionId) => ({ questionId }) as StaffQuestionItem),
    pageNumber,
    pageSize: 20,
    totalElements: 45,
  })

  it('réunit les pages sans doublon et connaît le rang de la première', () => {
    expect(moderationQueue([page(1, 'a', 'b'), page(2, 'b', 'c')])).toEqual({
      questions: ['a', 'b', 'c'],
      offset: 20,
      total: 45,
    })
  })

  it('est vide tant que rien n’est lu', () => {
    expect(moderationQueue(undefined)).toEqual({ questions: [], offset: 0, total: 0 })
  })
})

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
