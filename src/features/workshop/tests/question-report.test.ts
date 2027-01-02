import { describe, expect, it } from 'vitest'
import { questionReportDetails, questionReportReasons } from '../domain/question-report.js'

describe("signalement d'une question", () => {
  it("ne propose les motifs de l'image que s'il y en a une", () => {
    expect(questionReportReasons(false).map(({ value }) => value)).toEqual(['ANSWERS', 'QUESTION'])
    expect(questionReportReasons(true).map(({ value }) => value)).toEqual([
      'ANSWERS',
      'QUESTION',
      'IMAGE',
      'IMAGE_RIGHTS',
    ])
  })

  it('adapte la précision au motif seul', () => {
    expect(questionReportDetails(['IMAGE_RIGHTS']).label).toBe('report.question.IMAGE_RIGHTS.ask')
    expect(questionReportDetails([]).label).toBe('report.details')
    expect(questionReportDetails(['IMAGE', 'ANSWERS']).label).toBe('report.details')
  })
})
