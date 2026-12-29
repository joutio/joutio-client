import type { OpenReportItem, QuestionReportsScreen, QuestionStatus } from '../types.js'
import type { StaffQuestionScreen, StaffReportItem } from '../../moderation/types.js'

/**
 * Un signalement tel que l'écran Signalements le montre. Son auteur (`null` : compte supprimé) et son issue ne sont
 * servis qu'au staff : absents du signalement lu par l'équipe du sujet.
 */
export type ReportItem = OpenReportItem & Partial<Pick<StaffReportItem, 'reporter' | 'status'>>

/** Les signalements d'une question, la même forme pour l'équipe du sujet et pour le staff. */
export interface QuestionDossier extends Pick<
  QuestionReportsScreen,
  'topic' | 'question' | 'correctAnswer' | 'reported' | 'reasons' | 'history'
> {
  status: QuestionStatus
  /** Les ouverts d'abord ; pour l'équipe, eux seuls. */
  reports: readonly ReportItem[]
  /** Nombre de signalements ouverts. */
  open: number
}

export const teamDossier = ({ open, suspended, ...screen }: QuestionReportsScreen): QuestionDossier => ({
  ...screen,
  status: suspended ? 'SUSPENDED' : 'APPROVED',
  reports: open,
  open: open.length,
})

export const staffDossier = (screen: StaffQuestionScreen): QuestionDossier => ({
  ...screen,
  open: screen.reports.filter(({ status }) => status === 'OPEN').length,
})
