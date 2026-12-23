import type { Translator } from '../../../core/i18n/translate.js'

/** Pourquoi l'entrée dans un salon est refusée, d'après le problème poussé par le BFF. */
export type RoomRefusal = 'FULL' | 'NOT_INVITED' | 'GONE' | 'UNAVAILABLE'

export function roomRefusalOf(problemType: string | null): RoomRefusal {
  if (problemType === 'urn:joutio:room:alreadyFull') return 'FULL'
  if (problemType === 'urn:joutio:room:notInvited' || problemType === 'urn:joutio:room:invitationPending')
    return 'NOT_INVITED'
  if (problemType === 'urn:joutio:room:notFound' || problemType === 'urn:joutio:room:notAvailable') return 'GONE'
  return 'UNAVAILABLE'
}

/** Le message d'un refus d'entrée, au-dessus de « Réessayer » ; un salon disparu se montre comme introuvable. */
export function roomRefusalText(refusal: RoomRefusal, t: Translator): string {
  switch (refusal) {
    case 'FULL':
      return t('room.refusedFull')
    case 'NOT_INVITED':
      return t('room.refusedNotInvited')
    case 'GONE':
      return t('room.notFoundText')
    case 'UNAVAILABLE':
      return t('room.presenceError')
  }
}
