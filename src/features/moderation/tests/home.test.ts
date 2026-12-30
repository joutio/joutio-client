import { expect, it } from 'vitest'
import { moderationWaiting } from '../domain/home.js'

it('compte les joueurs, les contenus et les bugs qui attendent', () => {
  expect(moderationWaiting({ players: 0, notices: 0, bugs: 1 })).toBe(1)
  expect(moderationWaiting({ players: 2, notices: 3, bugs: 4 })).toBe(9)
})
