// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { act } from '@testing-library/react'
import { fakeRealtime, renderWithJoutio } from '../../../testing/joutio.js'
import { NOTIFICATIONS_DESTINATION, useNotificationToasts } from '../notifications.js'

const item = (notificationId: string, read = false) => ({
  notificationId,
  type: 'FOLLOW',
  actor: null,
  topic: null,
  sourceId: 's1',
  gameId: null,
  topicUnpublishReason: null,
  expiresAt: null,
  read,
  createdAt: '2026-11-12T10:00:00Z',
})

describe('useNotificationToasts', () => {
  it('annonce chaque notification une fois, pas une notification lue', () => {
    const realtime = fakeRealtime()
    const toast = vi.fn()
    renderWithJoutio(() => useNotificationToasts(true, toast), { realtime: realtime.transport })

    act(() => {
      realtime.push(NOTIFICATIONS_DESTINATION, item('n1'))
      realtime.push(NOTIFICATIONS_DESTINATION, item('n1'))
      realtime.push(NOTIFICATIONS_DESTINATION, item('n2', true))
    })

    expect(toast).toHaveBeenCalledTimes(1)
    expect(toast.mock.calls[0]?.[0]).toMatchObject({ notificationId: 'n1' })
  })
})
