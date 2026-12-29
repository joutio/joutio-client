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
export const preparationStep = (status: RoomState['status']): number =>
  preparationComplete(status) ? PREPARATION_STEPS.length : 0

/** Préparation terminée : la partie est créée. */
export const preparationComplete = (status: RoomState['status']): boolean => status === 'COMPLETED'
