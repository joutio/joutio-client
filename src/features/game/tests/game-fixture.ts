import type {
  GameEvent,
  GameParticipantResponse,
  GameResponse,
  GameRoundResponse,
  ParticipantId,
  RoundAnswerResponse,
} from '../domain/game-response.js'

const ROUND_NAMES = ['ROUND_1', 'ROUND_2', 'ROUND_3', 'ROUND_4', 'ROUND_5', 'ROUND_6', 'ROUND_7'] as const

/** Une manche créée, question en français, bonne réponse B, sans réponse. */
export const round = (index: number): GameRoundResponse => ({
  round: ROUND_NAMES[index]!,
  questionId: `q${index + 1}`,
  correctAnswer: 'B',
  translations: { fr: { text: `Question ${index + 1}`, answers: { A: 'a', B: 'b', C: 'c', D: 'd' } } },
  imageUrl: null,
  difficulty: 'EASY',
  status: 'CREATED',
  answers: [],
  shownAt: null,
  revealAt: null,
  revealedAt: null,
  answerDeadlineAt: null,
  closedAt: null,
  nextRoundAt: null,
})

/** La réponse du joueur `participantId` à une manche. */
export const answer = (
  participantId: ParticipantId,
  choice: RoundAnswerResponse['choice'],
  points = 0,
  timeMs = 0,
): RoundAnswerResponse => ({ participantId, choice, points, timeMs })

/** Un joueur de la partie, humain, score nul. */
export const participant = (
  participantId: ParticipantId,
  playerId: string,
  overrides: Partial<GameParticipantResponse> = {},
): GameParticipantResponse => ({
  participantId,
  playerId,
  name: playerId,
  type: 'HUMAN',
  progress: null,
  score: 0,
  ...overrides,
})

/** Les deux joueurs u1 (Ada, Elo 1000) et u2 (Alan, Elo 1100), avec leurs scores. */
export const players = (player1Score = 0, player2Score = 0): GameParticipantResponse[] => [
  participant('PLAYER_1', 'u1', { name: 'Ada', progress: 1000, score: player1Score }),
  participant('PLAYER_2', 'u2', { name: 'Alan', progress: 1100, score: player2Score }),
]

/** Une partie créée entre u1 et u2, sept manches, à la version 0. */
export const createdGame = (overrides: Partial<GameResponse> = {}): GameResponse => ({
  gameId: 'g1',
  version: 0,
  topicId: 't1',
  participants: players(),
  botDifficulty: null,
  status: 'IN_PROGRESS',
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
