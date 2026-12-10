import { describe, expect, it } from 'vitest'
import { onGameEvent, participantOf } from '../domain/game-response.js'
import { createdGame, event, players } from './game-fixture.js'

const at = '2026-12-01T10:00:05Z'

describe('onGameEvent', () => {
  it('opens a round, then makes it answerable', () => {
    const shown = onGameEvent(
      createdGame(),
      event('RoundStartedEvent', 2, {
        gameId: 'g1',
        round: 'ROUND_1',
        shownAt: at,
        revealAt: '2026-12-01T10:00:07Z',
      }),
    )
    expect(shown.rounds[0]).toMatchObject({ status: 'QUESTION_SHOWN', shownAt: at })
    const answerable = onGameEvent(
      shown,
      event('QuestionRevealedEvent', 3, {
        gameId: 'g1',
        round: 'ROUND_1',
        revealedAt: '2026-12-01T10:00:07Z',
        answerDeadlineAt: '2026-12-01T10:00:18Z',
      }),
    )
    expect(answerable.rounds[0]).toMatchObject({ status: 'ANSWERABLE', answerDeadlineAt: '2026-12-01T10:00:18Z' })
  })

  it('records an answer on the right player and sums the scores', () => {
    const answered = onGameEvent(
      createdGame(),
      event('QuestionAnsweredEvent', 4, {
        gameId: 'g1',
        round: 'ROUND_2',
        questionId: 'q2',
        playerId: 'u2',
        playerType: 'HUMAN',
        choice: 'B',
        correct: true,
        answeredAt: at,
        pointsEarned: 17,
        timeMs: 1200,
      }),
    )
    expect(answered.rounds[1]?.answers).toEqual([{ participantId: 'PLAYER_2', choice: 'B', points: 17, timeMs: 1200 }])
    expect(participantOf(answered, 'PLAYER_2')?.score).toBe(17)
    expect(participantOf(answered, 'PLAYER_1')?.score).toBe(0)
  })

  it('ends the game, keeping the scores summed from the answers', () => {
    const ended = onGameEvent(
      createdGame({ participants: players(90, 40) }),
      event('GameEndedEvent', 30, {
        gameId: 'g1',
        winnerId: 'u1',
        player1Id: 'u1',
        player1Name: 'Ada',
        player2Id: 'u2',
        player2Name: 'Alan',
        topicId: 't1',
        player1FinalScore: 90,
        player2FinalScore: 40,
        player1CorrectAnswers: 5,
        player2CorrectAnswers: 2,
        player1FastAnswers: 1,
        player2FastAnswers: 0,
        player1ImageCorrectAnswers: 0,
        player2ImageCorrectAnswers: 0,
        endedAt: at,
      }),
    )
    expect(ended).toMatchObject({ status: 'FINISHED', winnerId: 'u1', endedAt: at })
    expect(ended.participants.map((player) => player.score)).toEqual([90, 40])
  })

  it('cancels the game with its reason', () => {
    const cancelled = onGameEvent(
      createdGame(),
      event('GameCancelledEvent', 5, { gameId: 'g1', reason: 'GAME_EXPIRED', cancelledAt: at }),
    )
    expect(cancelled).toMatchObject({ status: 'CANCELED', cancelReason: 'GAME_EXPIRED' })
  })
})
