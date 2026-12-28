import { describe, expect, it } from 'vitest'
import { Arena } from '../domain/arena.js'
import { duelState, round } from './duel-fixture.js'
import {
  ANSWERS_APPEAR_MS,
  QUESTION_READ_MS,
  RESULT_DELAY_MS,
  ROUND_INTRO_MS,
  ROUND_SECONDS,
} from '../domain/constants.js'

const SHOWN = Date.parse('2026-11-11T10:00:00.000Z')
const REVEALED = SHOWN + QUESTION_READ_MS
const DEADLINE = REVEALED + ANSWERS_APPEAR_MS + ROUND_SECONDS * 1000
const iso = (ms: number) => new Date(ms).toISOString()

const game = duelState({
  rounds: [
    {
      ...round(0),
      status: 'ANSWERABLE',
      shownAt: iso(SHOWN),
      revealAt: iso(REVEALED),
      revealedAt: iso(REVEALED),
      answerDeadlineAt: iso(DEADLINE),
    },
    ...[1, 2, 3, 4, 5, 6].map(round),
  ],
})

function question(now: number) {
  const scene = new Arena(game).sceneAt(now)
  if (scene.kind !== 'question') throw new Error(`scène ${scene.kind}`)
  return scene
}

describe('Arena.sceneAt, manche ouverte', () => {
  it('verrouille la question pendant la lecture, chrono plein et arrêté', () => {
    const scene = question(SHOWN + 500)
    expect(scene.locked).toBe(true)
    expect(scene.timerRunning).toBe(false)
    expect(scene.timeLeft).toBe(ROUND_SECONDS)
  })

  it("ouvre les réponses à la révélation sans lancer le chrono pendant l'apparition", () => {
    const scene = question(REVEALED + ANSWERS_APPEAR_MS - 1)
    expect(scene.locked).toBe(false)
    expect(scene.timerRunning).toBe(false)
    expect(scene.timeLeft).toBe(ROUND_SECONDS)
  })

  it("lance le chrono à la fin de l'apparition", () => {
    const start = REVEALED + ANSWERS_APPEAR_MS
    expect(question(start).timerRunning).toBe(true)
    expect(question(start + 2500).timeLeft).toBeCloseTo(7.5)
  })

  it("tombe à 0 à l'échéance serveur", () => {
    const scene = question(DEADLINE)
    expect(scene.timerRunning).toBe(true)
    expect(scene.timeLeft).toBe(0)
  })
})

describe('Arena.sceneAt, autour des manches', () => {
  const FIRST = Date.parse('2026-11-11T09:00:00.000Z')
  const announced = (index: number, introAt: number) => ({
    ...round(index),
    introAt: iso(introAt),
    shownAt: iso(introAt + ROUND_INTRO_MS),
  })

  it("joue l'écran VS au début de la partie", () => {
    const scene = new Arena(duelState({ startedAt: iso(FIRST) })).sceneAt(FIRST + 100)
    expect(scene).toMatchObject({ kind: 'vs', elapsedMs: 100 })
  })

  it("garde le VS jusqu'à l'annonce de la manche 1, puis relit la partie si elle tarde", () => {
    const waiting = new Arena(duelState({ startedAt: iso(FIRST) }))
    expect(waiting.sceneAt(FIRST + 4800)).toMatchObject({ kind: 'vs', overdue: false })
    expect(waiting.sceneAt(FIRST + 7000)).toMatchObject({ kind: 'vs', overdue: true })
    const arena = new Arena(duelState({ startedAt: iso(FIRST), rounds: [announced(0, FIRST + 1500)] }))
    expect(arena.sceneAt(FIRST + 1499).kind).toBe('vs')
    expect(arena.sceneAt(FIRST + 1500).kind).toBe('roundIntro')
  })

  it("annonce la manche à l'instant prévu, après la correction de la précédente", () => {
    const closed = FIRST + 60_000
    const introAt = closed + RESULT_DELAY_MS
    const arena = new Arena(
      duelState({ rounds: [{ ...round(0), status: 'CLOSED', closedAt: iso(closed) }, announced(1, introAt)] }),
    )
    expect(arena.sceneAt(introAt - 1).kind).toBe('reveal')
    expect(arena.sceneAt(introAt + 100)).toMatchObject({
      kind: 'roundIntro',
      round: 1,
      elapsedMs: 100,
      remainingMs: ROUND_INTRO_MS - 100,
    })
  })

  it("attend tant que le premier tour n'est pas daté", () => {
    expect(new Arena(duelState()).sceneAt(FIRST)).toEqual({ kind: 'waiting', overdue: false })
  })

  it('laisse finir la révélation de la dernière manche avant le résultat', () => {
    const closed = FIRST + 60_000
    const finished = duelState({
      status: 'FINISHED',
      rounds: [...[0, 1, 2, 3, 4, 5].map(round), { ...round(6), status: 'CLOSED', closedAt: iso(closed) }],
    })
    expect(new Arena(finished).sceneAt(closed + 100).kind).toBe('reveal')
    expect(new Arena(finished).sceneAt(closed + RESULT_DELAY_MS).kind).toBe('result')
  })

  it("montre le résultat d'une partie annulée", () => {
    expect(new Arena(duelState({ status: 'CANCELED' })).sceneAt(FIRST).kind).toBe('result')
  })
})
