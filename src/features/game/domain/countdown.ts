import type { Translator } from '../../../core/i18n/translate.js'

/**
 * Décompte d'une échéance de salon : au-delà d'une heure (salon de 24 h) heures et minutes, dans la dernière heure
 * minutes et secondes. `null` sans échéance.
 */
export function countdownOf(expiresAt: string | null | undefined, now: number, t: Translator): string | null {
  if (!expiresAt) return null
  const left = Math.max(0, Math.round((Date.parse(expiresAt) - now) / 1000))
  const pad = (value: number) => String(value).padStart(2, '0')
  if (left >= 3600)
    return t('time.hoursMinutes', { h: Math.floor(left / 3600), m: pad(Math.floor((left % 3600) / 60)) })
  return `${Math.floor(left / 60)}:${pad(left % 60)}`
}

/**
 * Secondes avant que l'adversaire sans connexion soit déclaré forfait (`DuelState.opponentForfeitAt`), à l'instant
 * serveur `now`. `null` tant qu'il est connecté.
 */
export function forfeitSecondsOf(forfeitAt: string | null | undefined, now: number): number | null {
  if (!forfeitAt) return null
  return Math.max(0, Math.ceil((Date.parse(forfeitAt) - now) / 1000))
}
