import { describe, expect, it } from 'vitest'
import { follow, block } from '../../../testing/resources.js'
import { onPlayerPopularityEvent } from '../domain/player-popularity-resource.js'
import {
  onPlayerBlockEvent,
  onPlayerFollowEvent,
  pairKey,
  relationOf,
  type PlayerBlockEvent,
  type PlayerFollowEvent,
} from '../domain/relation-resource.js'

describe('relation', () => {
  it('keeps the follow after an unfollow, unfollowed', () => {
    const event = {
      query: 'player-follow',
      key: 'a:b',
      version: 2,
      type: 'PlayerUnfollowedEvent',
      payload: { followerId: 'a', followedId: 'b', unfollowedAt: 'x' },
    } as PlayerFollowEvent
    expect(onPlayerFollowEvent(follow('a', 'b'), event)).toMatchObject({ followed: false, changedAt: 'x' })
  })

  it('composes the relation of the viewer from his follow, his block and the block of the target', () => {
    const unblocked = {
      query: 'player-block',
      key: 'b:a',
      version: 2,
      type: 'PlayerUnblockedEvent',
      payload: { blockerId: 'b', blockedId: 'a', unblockedAt: 'x' },
    } as PlayerBlockEvent
    expect(relationOf(follow('a', 'b'), null, block('b', 'a'))).toEqual({
      following: true,
      blocked: false,
      blockedBy: true,
    })
    expect(relationOf(null, null, onPlayerBlockEvent(block('b', 'a'), unblocked)).blockedBy).toBe(false)
    expect(pairKey('a', 'a')).toBeUndefined()
  })

  it('takes the counters of the popularity event', () => {
    const popularity = { userId: 'a', followers: 1, following: 0, version: 0 }
    expect(
      onPlayerPopularityEvent(popularity, {
        query: 'player-popularity',
        key: 'a',
        version: 1,
        type: 'PlayerPopularityChangedEvent',
        payload: {
          userId: 'a',
          source: 'FOLLOWING',
          sourceId: 'b',
          counted: true,
          followers: 1,
          following: 1,
          changedAt: 'x',
        },
      }),
    ).toMatchObject({ followers: 1, following: 1 })
  })
})
