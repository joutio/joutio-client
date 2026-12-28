import type { Schema } from '../../core/api/types.js'

/** Atelier : mes sujets, un sujet, son équipe, ses questions, la modération, les signalements ([écrans](docs/api/ecrans.md#atelier)). */
export type WorkshopScreen = Schema<'WorkshopScreen'>
export type CreationQuotaItem = Schema<'CreationQuotaItem'>
export type WorkshopTopicItem = Schema<'WorkshopTopicItem'>
export type SameNameScreen = Schema<'SameNameScreen'>
export type WorkshopTopicScreen = Schema<'WorkshopTopicScreen'>
export type TopicStatus = WorkshopTopicScreen['status']
export type TopicRole = NonNullable<WorkshopTopicScreen['role']>
export type TopicAction = WorkshopTopicScreen['actions'][number]
export type TopicTitles = WorkshopTopicScreen['titles']
export type TitleLanguage = keyof TopicTitles
export type TeamMemberItem = Schema<'TeamMemberItem'>
export type OwnQuestionsItem = Schema<'OwnQuestionsItem'>
export type TeamScreen = Schema<'TeamScreen'>
export type TeamCandidatesScreen = Schema<'TeamCandidatesScreen'>
export type WorkshopQuestionsScreen = Schema<'WorkshopQuestionsScreen'>
export type WorkshopQuestionRow = Schema<'WorkshopQuestionRow'>
export type QuestionEditorScreen = Schema<'QuestionEditorScreen'>
export type QuestionStatus = QuestionEditorScreen['status']
export type QuestionAction = QuestionEditorScreen['actions'][number]
export type QuestionContent = Schema<'QuestionContent'>
export type QuestionLanguage = QuestionContent['language']
export type CreateTopicRequest = Schema<'CreateTopicRequest'>
export type TeamRole = Schema<'AddTopicMemberRequest'>['role']
export type CreateQuestionRequest = Schema<'CreateQuestionRequest'>
export type UpdateQuestionContentRequest = Schema<'UpdateQuestionContentRequest'>
export type ModerationScreen = Schema<'ModerationScreen'>
export type ModerationQuestionItem = Schema<'ModerationQuestionItem'>
export type ReportedQuestionItem = Schema<'ReportedQuestionItem'>
export type QuestionReportsScreen = Schema<'QuestionReportsScreen'>
export type OpenReportItem = Schema<'OpenReportItem'>
export type WorkshopQuestionView = Schema<'WorkshopQuestionView'>
export type QuestionReportReason = Schema<'ReportQuestionRequest'>['reasons'][number]
