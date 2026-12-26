import type { DuelRound, DuelState } from '../types.js'

/** Une manche créée, sans question encore montrée ni réponse. */
export const round = (index: number): DuelRound => ({
  round: index + 1,
  bonus: index === 6,
  status: 'CREATED',
  shownAt: null,
  revealAt: null,
  revealedAt: null,
  answerDeadlineAt: null,
  closedAt: null,
  nextRoundAt: null,
  question: null,
  correctAnswer: null,
  myAnswer: null,
  opponentAnswer: null,
})

/** Un duel en cours, sept manches, à la version 0. */
export const duelState = (overrides: Partial<DuelState> = {}): DuelState => ({
  gameId: 'g1',
  status: 'IN_PROGRESS',
  startedAt: null,
  firstRoundAt: null,
  endedAt: null,
  winnerId: null,
  forfeiterId: null,
  opponentForfeitAt: null,
  cancelReason: null,
  myScore: 0,
  opponentScore: 0,
  rounds: [0, 1, 2, 3, 4, 5, 6].map(round),
  version: 0,
  ...overrides,
})
