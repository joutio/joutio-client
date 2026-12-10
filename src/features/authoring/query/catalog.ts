import { catalogCommand, catalogQuery, catalogCreation } from '../../../core/catalog/catalog.js'
import { onQuestionReportThreadEvent, onTopicModerationEvent } from '../domain/workshop-lists.js'

/** Ce qui attend l'équipe d'un sujet (`topic-moderation`) : à valider, signalées, suspendues. */
export const topicModerationQuery = catalogQuery('topic-moderation', onTopicModerationEvent)

/**
 * Le fil des signalements d'une question (`question-report-thread`), clé `lecteur:question`, réservé au créateur et
 * aux administrateurs du sujet.
 */
export const questionReportThreadQuery = catalogQuery('question-report-thread', onQuestionReportThreadEvent)

export const updateTopicName = catalogCommand('update-topic-name')
export const updateTopicDescription = catalogCommand('update-topic-description')
export const updateTopicCategory = catalogCommand('update-topic-category')
export const updateTopicImage = catalogCommand('update-topic-image')
export const updateTopicBanner = catalogCommand('update-topic-banner')
export const updateTopicPictogram = catalogCommand('update-topic-pictogram')
export const updateTopicTitles = catalogCommand('update-topic-titles')
export const publishTopic = catalogCommand('publish-topic')
export const unpublishTopic = catalogCommand('unpublish-topic')
export const deleteTopic = catalogCommand('delete-topic')
export const addTopicMember = catalogCommand('add-topic-member')
export const updateTopicMemberRole = catalogCommand('update-topic-member-role')
export const removeTopicMember = catalogCommand('remove-topic-member')
export const updateQuestionContent = catalogCommand('update-question-content')
export const updateQuestionCorrectAnswer = catalogCommand('update-question-correct-answer')
export const updateQuestionImage = catalogCommand('update-question-image')
export const approveQuestion = catalogCommand('approve-question')
export const rejectQuestion = catalogCommand('reject-question')
export const resubmitQuestion = catalogCommand('resubmit-question')
export const archiveQuestion = catalogCommand('archive-question')
export const restoreQuestion = catalogCommand('restore-question')
export const deleteQuestion = catalogCommand('delete-question')
export const createTopicCommand = catalogCreation('create-topic')
export const createQuestionCommand = catalogCreation('create-question')
export const resolveQuestionReport = catalogCommand('resolve-question-report')
export const dismissQuestionReport = catalogCommand('dismiss-question-report')
export const reportQuestionCommand = catalogCommand('report-question')
export const reportPlayerCommand = catalogCommand('report-player')
