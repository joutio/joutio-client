import { catalogCommand, catalogQuery, catalogCreation } from '../../../core/catalog/catalog.js'
import { onQuestionReportThreadEvent, onTopicModerationEvent } from '../domain/workshop-lists.js'

/** Ce qui attend l'équipe d'un sujet (`topic-moderation`) : à valider, signalées, suspendues. */
export const topicModerationQuery = catalogQuery('topic-moderation', onTopicModerationEvent)

/**
 * Le fil des signalements d'une question (`question-report-thread`), clé `lecteur:question`, réservé au créateur et
 * aux administrateurs du sujet.
 */
export const questionReportThreadQuery = catalogQuery('question-report-thread', onQuestionReportThreadEvent)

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
