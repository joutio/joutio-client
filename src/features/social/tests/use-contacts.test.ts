// @vitest-environment jsdom
import { waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { fakeHttp, renderWithJoutio } from '../../../testing/joutio.js'
import { follow, publicProfile, seedResource } from '../../../testing/resources.js'
import { useContactCard, useContacts } from '../hooks/use-contacts.js'
import type { ContactsList } from '../types.js'

it('reads pages of ids, and reads nothing without a player', async () => {
  const follows = [
    { followerId: 'b', followedId: 'a', followed: true, changedAt: 'x', version: 1 },
    { followerId: 'c', followedId: 'a', followed: true, changedAt: 'x', version: 1 },
  ]
  const page = {
    content: follows,
    pageNumber: 0,
    pageSize: 20,
    totalElements: 2,
    totalPages: 1,
    sorts: [],
    first: true,
    last: true,
    empty: false,
  }
  const http = fakeHttp({ get: () => page })
  let current: ContactsList = { userId: 'a', direction: 'followers' }
  const { result, rerender } = renderWithJoutio(() => useContacts(current), { http })

  await waitFor(() => expect(result.current.isSuccess).toBe(true))
  expect(http.get).toHaveBeenCalledWith('/api/queries/followers', {
    query: { userId: 'a', page: 0, size: 20 },
    signal: expect.anything(),
  })
  expect(result.current.data?.pages[0]).toMatchObject({ content: ['b', 'c'], totalElements: 2, last: true })

  const calls = http.get.mock.calls.length
  current = { userId: undefined, direction: 'followers' }
  rerender()
  expect(result.current.data).toBeUndefined()
  expect(http.get).toHaveBeenCalledTimes(calls)
})

it('composes a row from the player resources and the follow of the viewer', async () => {
  const { result, client } = renderWithJoutio(() => useContactCard('b', 'me'))
  seedResource(client, 'profile', 'b', publicProfile('b', 'Bruno'))
  seedResource(client, 'player-follow', 'me:b', follow('me', 'b'))
  seedResource(client, 'player-block', 'me:b', null)
  seedResource(client, 'player-block', 'b:me', null)
  seedResource(client, 'presence', 'b', { playerId: 'b', status: 'IN_GAME', lastSeenAt: null, version: 1 })

  await waitFor(() => expect(result.current.data?.pseudonym).toBe('Bruno'))
  expect(result.current.data).toMatchObject({ following: true, presence: { status: 'IN_GAME' } })
})
