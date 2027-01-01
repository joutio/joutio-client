import { describe, expect, it } from 'vitest'
import { rankBeyond } from '../domain/ranking.js'
import type { LeaderboardRowItem } from '../types.js'

const row = (rank: number, playerId = `p${rank}`) => ({ rank, xp: 100 - rank, player: { playerId } }) as LeaderboardRowItem
const shown = Array.from({ length: 10 }, (_, index) => row(index + 1))

describe('rankBeyond', () => {
  it('closes the list with the player, after the ranks it skips', () => {
    expect(rankBeyond(shown, row(47, 'me'))).toEqual({ me: row(47, 'me'), skipped: { from: 11, to: 46 } })
  })

  it('skips nothing when the player comes right after, or level with the last one', () => {
    expect(rankBeyond(shown, row(11, 'me'))?.skipped).toBeNull()
    expect(rankBeyond(shown, row(10, 'me'))?.skipped).toBeNull()
  })

  it('never repeats a player already shown, and says nothing without a rank', () => {
    expect(rankBeyond(shown, row(2))).toBeNull()
    expect(rankBeyond(shown, null)).toBeNull()
    expect(rankBeyond([], row(4, 'me'))).toBeNull()
  })
})
