import type { RoomState } from '../types.js'

/** Étapes de préparation affichées par le stepper du salon (ordre du flux serveur), clés `i18n`. */
export const PREPARATION_STEPS = [
  'room.stepPlayers',
  'room.stepProfiles',
  'room.stepQuestions',
  'room.stepLaunch',
] as const

/**
 * Étape en cours du stepper ; `PREPARATION_STEPS.length` quand la préparation est terminée (le salon ouvre alors
 * l'arène).
 */
export function preparationStep(status: RoomState['status']): number {
  switch (status) {
    case 'WAITING_PLAYERS':
      return 0
    case 'FETCHING_PLAYERS':
      return 1
    case 'FETCHING_PLAYED_QUESTIONS':
    case 'FETCHING_QUESTIONS':
      return 2
    case 'CREATING_GAME':
    case 'GAME_CREATED':
      return 3
    case 'COMPLETED':
      return PREPARATION_STEPS.length
    default:
      return 0
  }
}

/** Préparation terminée (lancement en cours ou partie créée). */
export const preparationComplete = (status: RoomState['status']): boolean =>
  status === 'CREATING_GAME' || status === 'GAME_CREATED' || status === 'COMPLETED'
