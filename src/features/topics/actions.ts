import { useAction } from '../../core/action/use-action.js'

/** Suivre un sujet, ne plus le suivre (`FOLLOWED_TOPICS` fait relire les écrans concernés). */
export const useFollowTopic = () => useAction('put', '/api/me/followed-topics/{topicId}')
export const useUnfollowTopic = () => useAction('delete', '/api/me/followed-topics/{topicId}')
