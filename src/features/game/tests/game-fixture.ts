import type { GameEvent, GameResponse, GameRoundResponse } from '../domain/game-response.js'

const ROUND_NAMES = ['ROUND_1', 'ROUND_2', 'ROUND_3', 'ROUND_4', 'ROUND_5', 'ROUND_6', 'ROUND_7'] as const

/** Une manche créée, question en français, bonne réponse B. */
export const round = (index: number): GameRoundResponse => ({
  round: ROUND_NAMES[index]!,
  questionId: `q${index + 1}`,
  questionText: `Question ${index + 1}`,
  correctAnswer: 'B',
  player1Choice: null,
  player1Points: 0,
  player1TimeMs: null,
  player2Choice: null,
  player2Points: 0,
  player2TimeMs: null,
  status: 'CREATED',
  shownAt: null,
  revealAt: null,
  revealedAt: null,
  answerDeadlineAt: null,
  closedAt: null,
  nextRoundAt: null,
  answers: { A: 'a', B: 'b', C: 'c', D: 'd' },
  translations: {},
  imageUrl: null,
  imageAlt: null,
  difficulty: 'EASY',
})

/** Une partie créée entre u1 et u2, sept manches, à la version 0. */
export const createdGame = (overrides: Partial<GameResponse> = {}): GameResponse => ({
  gameId: 'g1',
  version: 0,
  topicId: 't1',
  player1Id: 'u1',
  player1Name: 'Ada',
  player2Id: 'u2',
  player2Name: 'Alan',
  opponent: 'HUMAN',
  botDifficulty: null,
  player1Progress: { rating: 1000 },
  player2Progress: { rating: 1100 },
  status: 'IN_PROGRESS',
  player1Score: 0,
  player2Score: 0,
  winnerId: null,
  forfeiterId: null,
  cancelReason: null,
  createdAt: '2026-12-01T10:00:00Z',
  startedAt: null,
  firstRoundAt: null,
  endedAt: null,
  rounds: ROUND_NAMES.map((_, index) => round(index)),
  ...overrides,
})

/** Un événement de la partie g1. */
export const event = <T extends GameEvent['type']>(
  type: T,
  version: number,
  payload: Extract<GameEvent, { type: T }>['payload'],
) => ({ query: 'game', key: 'g1', version, type, payload }) as Extract<GameEvent, { type: T }>
