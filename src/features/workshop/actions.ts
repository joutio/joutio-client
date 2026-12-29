import { useAction } from '../../core/action/use-action.js'

/** Sujet : création, un champ par action (une langue pour les textes), publication, suppression. */
export const useCreateTopic = () => useAction('post', '/api/topics')
export const useDeleteTopic = () => useAction('delete', '/api/topics/{topicId}')
export const useUpdateTopicName = () => useAction('put', '/api/topics/{topicId}/names/{language}')
export const useUpdateTopicDescription = () => useAction('put', '/api/topics/{topicId}/descriptions/{language}')
export const useClearTopicDescription = () => useAction('delete', '/api/topics/{topicId}/descriptions/{language}')
export const useUpdateTopicTitles = () => useAction('put', '/api/topics/{topicId}/titles/{language}')
export const useUpdateTopicCategory = () => useAction('put', '/api/topics/{topicId}/category')
export const useUpdateTopicBanner = () => useAction('put', '/api/topics/{topicId}/banner')
export const useClearTopicBanner = () => useAction('delete', '/api/topics/{topicId}/banner')
export const useUpdateTopicPictogram = () => useAction('put', '/api/topics/{topicId}/pictogram')
export const useClearTopicPictogram = () => useAction('delete', '/api/topics/{topicId}/pictogram')
export const usePublishTopic = () => useAction('put', '/api/topics/{topicId}/publication')
export const useUnpublishTopic = () => useAction('delete', '/api/topics/{topicId}/publication')

/** Sujet, pour le staff seul (`CLOSE`, `REOPEN`, `MARK_OFFICIAL`, `UNMARK_OFFICIAL`). */
export const useCloseTopic = () => useAction('put', '/api/admin/topics/{topicId}/closure')
export const useReopenTopic = () => useAction('delete', '/api/admin/topics/{topicId}/closure')
export const useMarkTopicOfficial = () => useAction('put', '/api/admin/topics/{topicId}/official')
export const useUnmarkTopicOfficial = () => useAction('delete', '/api/admin/topics/{topicId}/official')

/** Équipe : inviter, changer un rôle, retirer. */
export const useAddTopicMember = () => useAction('post', '/api/topics/{topicId}/members')
export const useUpdateTopicMemberRole = () => useAction('put', '/api/topics/{topicId}/members/{memberId}/role')
export const useRemoveTopicMember = () => useAction('delete', '/api/topics/{topicId}/members/{memberId}')
/** Un membre, hors créateur, quitte l'équipe de lui-même (`LEAVE`). */
export const useLeaveTopic = () => useAction('delete', '/api/topics/{topicId}/members/me')

/** Question : création, un champ par action, puis une action par transition. */
export const useCreateQuestion = () => useAction('post', '/api/topics/{topicId}/questions')
export const useDeleteQuestion = () => useAction('delete', '/api/questions/{questionId}')
export const useUpdateQuestionContent = () => useAction('put', '/api/questions/{questionId}/contents/{language}')
export const useUpdateQuestionCorrectAnswer = () => useAction('put', '/api/questions/{questionId}/correct-answer')
export const useUpdateQuestionImage = () => useAction('put', '/api/questions/{questionId}/image')
export const useClearQuestionImage = () => useAction('delete', '/api/questions/{questionId}/image')
export const useApproveQuestion = () => useAction('put', '/api/questions/{questionId}/approval')
export const useRejectQuestion = () => useAction('put', '/api/questions/{questionId}/rejection')
export const useResubmitQuestion = () => useAction('put', '/api/questions/{questionId}/resubmission')
export const useReinstateQuestion = () => useAction('put', '/api/questions/{questionId}/reinstatement')
/** Pour le staff seul (`SUSPEND`). */
export const useSuspendQuestion = () => useAction('put', '/api/admin/questions/{questionId}/suspension')
export const useArchiveQuestion = () => useAction('put', '/api/questions/{questionId}/archive')
export const useRestoreQuestion = () => useAction('delete', '/api/questions/{questionId}/archive')

/** Signalements : signaler une question jouée ; clore tout le fil d'une question (gestionnaire). */
export const useReportQuestion = () => useAction('post', '/api/questions/{questionId}/reports')
export const useCloseQuestionReports = () => useAction('put', '/api/questions/{questionId}/reports/closure')
