import { parseEnvelope, useSubscription } from '../../../core/realtime/use-subscription.js'
import type { JoinRefusal } from '../types.js'

/** Refus d'entrée d'après le type du problème poussé par le BFF. */
export function joinRefusalOf(problemType: string | undefined): JoinRefusal {
  if (problemType === 'urn:joutio:room:alreadyFull') return 'FULL'
  if (problemType === 'urn:joutio:room:notInvited' || problemType === 'urn:joutio:room:invitationPending')
    return 'NOT_INVITED'
  if (problemType === 'urn:joutio:room:notFound' || problemType === 'urn:joutio:room:notAvailable') return 'GONE'
  return 'UNAVAILABLE'
}

function parseRefusal(body: string): { roomId: string; refusal: JoinRefusal } | undefined {
  const frame = parseEnvelope(body) as { roomId?: unknown; problem?: { type?: unknown } } | undefined
  if (typeof frame?.roomId !== 'string') return undefined
  return {
    roomId: frame.roomId,
    refusal: joinRefusalOf(typeof frame.problem?.type === 'string' ? frame.problem.type : undefined),
  }
}

/**
 * Refus d'entrée dans un salon (`/user/queue/room-presence`) : salle pleine, joueur non invité ou défi pas encore
 * accepté, joueur ou sujet indisponible, salle disparue. `roomId` absent : aucun abonnement.
 */
export function useJoinRefusal(roomId: string | undefined, onRefusal: (refusal: JoinRefusal) => void) {
  useSubscription(roomId ? '/user/queue/room-presence' : undefined, parseRefusal, (event) => {
    if (event.roomId === roomId) onRefusal(event.refusal)
  })
}
