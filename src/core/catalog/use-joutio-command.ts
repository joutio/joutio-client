import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { segment, type HttpClient } from '../http.js'
import { useJoutio } from '../runtime/context.js'
import type { CommandResult, JoutioCommand, JoutioQuery, QueryEvent } from './catalog.js'
import { prune, queryEntryKey, type QueryEntry, type QueryPatch } from './use-joutio-query.js'

/** Changement optimiste d'une ressource, superposé à sa valeur le temps de la commande ; créé par `optimistic`. */
export interface OptimisticChange {
  readonly query: string
  readonly key: string
  readonly apply: (payload: unknown) => unknown
}

/** Changement optimiste d'une ressource, typé par sa requête. */
export const optimistic = <Payload, Event extends QueryEvent>(
  query: JoutioQuery<Payload, Event>,
  key: string,
  apply: (payload: NoInfer<Payload>) => NoInfer<Payload>,
): OptimisticChange => ({ query: query.name, key, apply: apply as (payload: unknown) => unknown })

export interface JoutioCommandOptions<Body> {
  /** Changements visibles dès l'envoi, sur les ressources que la commande écrit. */
  readonly optimistic?: (body: Body) => readonly OptimisticChange[]
  /**
   * Commande acceptée : reporte son effet sur une page REST non vivante affichée (inbox, préférences), sans la relire.
   */
  readonly accepted?: (body: Body, result: CommandResult) => void
}

/** Échec partiel d'un lot : seuls `failed` ont été refusés, les autres sont acquis. */
export class PartialFailure extends Error {
  readonly failed: readonly string[]
  readonly causes: readonly unknown[]

  constructor(failed: readonly string[], causes: readonly unknown[]) {
    super(`${failed.length} élément(s) refusé(s)`, { cause: causes[0] })
    this.name = 'PartialFailure'
    this.failed = failed
    this.causes = causes
  }
}

let nextPatchId = 0

type Placed = { readonly change: OptimisticChange; readonly id: number }

const editPatches = (
  client: QueryClient,
  change: OptimisticChange,
  edit: (patches: readonly QueryPatch<unknown>[], entry: QueryEntry<unknown>) => readonly QueryPatch<unknown>[],
) =>
  client.setQueryData<QueryEntry<unknown>>(queryEntryKey(change.query, change.key), (entry) =>
    entry ? prune({ ...entry, patches: edit(entry.patches, entry) }) : entry,
  )

/** Envoie une commande du catalogue : `POST /api/commands/<nom>`, réponse `{ id, version }`. */
export const sendJoutioCommand = <Body, Result extends CommandResult = CommandResult>(
  http: HttpClient,
  command: JoutioCommand<Body, Result>,
  body: Body,
) => http.post<Result>(`/api/commands/${segment(command.name)}`, body === undefined ? {} : { body })

const send = sendJoutioCommand

/** Superpose les changements optimistes d'une commande. */
function place<Body>(client: QueryClient, options: JoutioCommandOptions<Body>, body: Body): readonly Placed[] {
  return (options.optimistic?.(body) ?? []).map((change) => {
    const placed = { change, id: ++nextPatchId }
    editPatches(client, change, (patches) => [...patches, { id: placed.id, apply: change.apply, until: null }])
    return placed
  })
}

/** Retire les patchs d'une commande refusée : la valeur du serveur réapparaît telle quelle. */
const drop = (client: QueryClient, placed: readonly Placed[] | undefined) =>
  placed?.forEach(({ change, id }) =>
    editPatches(client, change, (patches) => patches.filter((patch) => patch.id !== id)),
  )

/**
 * Commande acceptée : chaque patch reste jusqu'à la `version` renvoyée ; sans version (le bus ne la renvoie pas
 * encore), jusqu'à la première valeur plus récente que celle détenue au succès.
 */
const settle = (client: QueryClient, placed: readonly Placed[], result: CommandResult | undefined) =>
  placed.forEach(({ change, id }) =>
    editPatches(client, change, (patches, entry) =>
      patches.map((patch) =>
        patch.id === id ? { ...patch, until: result?.version ?? (entry.value?.version ?? 0) + 1 } : patch,
      ),
    ),
  )

/**
 * Une commande du catalogue du BFF (ADR 0002) : `POST /api/commands/<nom>`, réponse `{ id, version }`.
 *
 * Optimisme sans retour arrière à écrire : chaque changement est un patch superposé à la valeur du serveur de la
 * ressource (`useJoutioQuery`), jamais écrit dedans. Échec : le patch est retiré. Succès : il reste jusqu'à ce que la
 * ressource atteigne la version de la commande. Aucune relecture au succès. L'app passe ses callbacks à `mutate`.
 */
export function useJoutioCommand<Body, Result extends CommandResult = CommandResult>(
  command: JoutioCommand<Body, Result>,
  options: JoutioCommandOptions<Body> = {},
) {
  return useJoutioSend<Body, Result>((body: Body) => sending(command, body), options, command.name)
}

/** Une commande prête à partir : la commande du catalogue et son corps. */
export interface Sending<Result extends CommandResult = CommandResult> {
  readonly command: JoutioCommand<unknown, Result>
  readonly body: unknown
}

export const sending = <Body, Result extends CommandResult = CommandResult>(
  command: JoutioCommand<Body, Result>,
  body: Body,
): Sending<Result> => ({ command: command as JoutioCommand<unknown, Result>, body })

/**
 * `useJoutioCommand` pour un hook qui reçoit une valeur de l'app (une catégorie, un id, un choix) plutôt que le corps :
 * `toSend` en déduit la commande et son corps, les options reçoivent la valeur.
 */
export function useJoutioSend<Value, Result extends CommandResult = CommandResult>(
  toSend: (value: Value) => Sending<Result>,
  options: JoutioCommandOptions<Value> = {},
  name?: string,
) {
  const { http } = useJoutio()
  const client = useQueryClient()
  return useMutation<Result, Error, Value, readonly Placed[]>({
    mutationKey: name ? ['joutio-command', name] : ['joutio-command'],
    mutationFn: (value) => {
      const { command, body } = toSend(value)
      return send(http, command, body)
    },
    onMutate: (value) => place(client, options, value),
    onError: (_error, _value, placed) => drop(client, placed),
    onSuccess: (result, value, placed) => {
      settle(client, placed, result)
      options.accepted?.(value, result)
    },
  })
}

/**
 * La même commande sur un lot d'ids (« Tout refuser ») : une commande par id (`toBody`), en parallèle, chacune avec ses
 * patchs. Seuls les refusés reviennent ; s'il y en a, la mutation échoue en `PartialFailure` (`failed` : leurs ids).
 */
export function useJoutioCommands<Body>(
  command: JoutioCommand<Body>,
  toBody: (id: string) => Body,
  options: JoutioCommandOptions<Body> = {},
) {
  const { http } = useJoutio()
  const client = useQueryClient()
  return useMutation<void, Error, readonly string[]>({
    mutationKey: ['joutio-command', command.name, 'batch'],
    mutationFn: async (ids) => {
      const results = await Promise.allSettled(
        ids.map(async (id) => {
          const body = toBody(id)
          const placed = place(client, options, body)
          try {
            const result = await send(http, command, body)
            settle(client, placed, result)
            options.accepted?.(body, result)
          } catch (error) {
            drop(client, placed)
            throw error
          }
        }),
      )
      const failed = ids.filter((_, index) => results[index]?.status === 'rejected')
      if (failed.length > 0) {
        throw new PartialFailure(
          failed,
          results.flatMap((result) => (result.status === 'rejected' ? [result.reason as unknown] : [])),
        )
      }
    },
  })
}
