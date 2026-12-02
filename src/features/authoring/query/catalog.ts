import { catalogCommand, catalogQuery, catalogResource, catalogCreation } from '../../../core/catalog/catalog.js'
import { onQuestionReportsEvent, onTopicsByMemberEvent } from '../domain/workshop-lists.js'

/** L'équipe d'un sujet (`topic-team`) : ids et rôles, publique comme des crédits. */
export const topicTeamQuery = catalogResource('topic-team')

/** La file d'un sujet (`topic-queue`) : à valider, signalées, suspendues. */
export const topicQueueQuery = catalogResource('topic-queue')

/** Les sujets dont le joueur est membre (`topics-by-member`). */
export const topicsByMemberQuery = catalogQuery('topics-by-member', onTopicsByMemberEvent)

/** La file des signalements d'un sujet (`question-reports`), réservée au créateur et aux administrateurs. */
export const questionReportsQuery = catalogQuery('question-reports', onQuestionReportsEvent)

export const editTopic = catalogCommand('edit-topic')
export const publishTopic = catalogCommand('publish-topic')
export const unpublishTopic = catalogCommand('unpublish-topic')
export const deleteTopic = catalogCommand('delete-topic')
export const setTopicMember = catalogCommand('set-topic-member')
export const removeTopicMember = catalogCommand('remove-topic-member')
export const editQuestion = catalogCommand('edit-question')
export const approveQuestion = catalogCommand('approve-question')
export const rejectQuestion = catalogCommand('reject-question')
export const resubmitQuestion = catalogCommand('resubmit-question')
export const archiveQuestion = catalogCommand('archive-question')
export const restoreQuestion = catalogCommand('restore-question')
export const deleteQuestion = catalogCommand('delete-question')
export const createTopicCommand = catalogCreation('create-topic')
export const createQuestionCommand = catalogCreation('create-question')
export const resolveQuestionReport = catalogCommand('resolve-question-report')
export const reportQuestionCommand = catalogCommand('report-question')
export const reportPlayerCommand = catalogCommand('report-player')
