import type { QueryClient } from '@tanstack/react-query'
import { SCREENS } from '../screen/keys.js'

/**
 * Durée minimale de l'attente d'une action : l'indicateur de chargement du bouton reste visible même quand le serveur
 * répond tout de suite. Le seul réglage des apps et de la lib.
 */
export const MIN_PENDING_MS = 500

/** Une action lancée aussi vite après la précédente est l'étape suivante du même geste : elle n'ajoute pas d'attente. */
const CHAIN_MS = 50

/** Au plus ce temps après la durée minimale pour que les écrans relus arrivent. */
const REREAD_WAIT_MS = 2000

interface Gate {
  /** Actions encore sous leur durée minimale. */
  holding: number
  /** Relectures retenues jusque-là. */
  deferred: (() => void)[]
  /** La durée minimale qu'hérite l'étape suivante d'un même geste, pendant `CHAIN_MS`. */
  chained: Promise<void> | null
}

const gates = new WeakMap<QueryClient, Gate>()

function gateOf(queryClient: QueryClient): Gate {
  const known = gates.get(queryClient)
  if (known) return known
  const gate: Gate = { holding: 0, deferred: [], chained: null }
  gates.set(queryClient, gate)
  return gate
}

// La lib n'a ni les types du DOM ni ceux de Node ; les deux plateformes fournissent ces minuteries.
declare function setTimeout(callback: () => void, ms: number): unknown
declare function clearTimeout(timer: unknown): void

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Exécute une relecture d'écran demandée par le fil, après la durée minimale de l'action en cours : sans cela, l'écran
 * changerait (ou la ligne pressée disparaîtrait) sous l'indicateur de chargement.
 */
export function afterPendingShown(queryClient: QueryClient, reread: () => void) {
  const gate = gates.get(queryClient)
  if (gate?.holding) gate.deferred.push(reread)
  else reread()
}

function minimumOf(gate: Gate): Promise<void> {
  if (gate.chained) return gate.chained
  gate.holding += 1
  return delay(MIN_PENDING_MS).then(() => {
    gate.holding -= 1
    if (gate.holding === 0) gate.deferred.splice(0).forEach((reread) => reread())
  })
}

/** Attend la fin des lectures d'écran en cours, au plus `REREAD_WAIT_MS`. */
async function screensRead(queryClient: QueryClient) {
  let late = false
  const timeout = setTimeout(() => (late = true), REREAD_WAIT_MS)
  do await delay(20)
  while (!late && queryClient.isFetching({ queryKey: [SCREENS] }) > 0)
  clearTimeout(timeout)
}

/**
 * Tient l'attente d'une action au moins `MIN_PENDING_MS`, succès comme refus, puis, après un succès, jusqu'à l'arrivée
 * des écrans en cours de relecture : le bouton ne revient pas avec son ancien libellé.
 */
export async function holdPending<T>(queryClient: QueryClient, work: () => Promise<T>): Promise<T> {
  const gate = gateOf(queryClient)
  const shown = minimumOf(gate)
  try {
    const [result] = await Promise.allSettled([work(), shown])
    if (result.status === 'rejected') throw result.reason
    await screensRead(queryClient)
    return result.value
  } finally {
    gate.chained = shown
    setTimeout(() => {
      if (gate.chained === shown) gate.chained = null
    }, CHAIN_MS)
  }
}
