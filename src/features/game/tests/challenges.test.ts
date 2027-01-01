import { describe, expect, it } from 'vitest'
import { openingSection } from '../domain/challenges.js'
import type { RoomItem } from '../types.js'

const open = (received: number, accepted: number) =>
  openingSection({ counts: { received, sent: 2, rooms: 3 }, challengeRooms: Array.from({ length: accepted }, () => ({}) as RoomItem) })

describe('openingSection', () => {
  it('opens where something waits for the player, a received challenge first', () => {
    expect(open(1, 1)).toBe('challenges')
    expect(open(0, 1)).toBe('rooms')
  })

  it('opens the players when only sent challenges and private rooms are left', () => {
    expect(open(0, 0)).toBe('players')
  })
})
