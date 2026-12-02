import type { InfiniteData } from '@tanstack/react-query'
import { typed } from '../../../core/query/keys.js'
import type { PageResponse } from '../../../core/types/common.js'
import type { NotificationPreference, NotificationResponse } from '../types.js'

/** Pages REST non vivantes de l'inbox et des préférences, relues à l'ouverture de leur écran. */
export const notificationKeys = {
  root: ['notifications'] as const,
  list: () => typed<InfiniteData<PageResponse<NotificationResponse>, number>>()(['notifications', 'list']),
  preferences: () => typed<NotificationPreference[]>()(['notifications', 'preferences']),
}
