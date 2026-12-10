import type { InfiniteData } from '@tanstack/react-query'
import { typed } from '../../../core/query/keys.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { NotificationPreferencesResponse, NotificationResponse } from '../types.js'

/** Pages REST non vivantes de l'inbox et des préférences, relues à l'ouverture de leur écran. */
export const notificationKeys = {
  root: ['notifications'] as const,
  list: () => typed<InfiniteData<SearchResponse<NotificationResponse>, number>>()(['notifications', 'list']),
  preferences: () => typed<NotificationPreferencesResponse>()(['notifications', 'preferences']),
}
