import { useMutation, useQueryClient, type DataTag, type QueryClient, type QueryKey } from '@tanstack/react-query'
import { segment, type HttpClient } from '../http.js'
import { useJoutio } from '../runtime/context.js'
import type { CommandResult, JoutioCommand, JoutioQuery, QueryEvent } from './catalog.js'
import { queryEntryKey, type QueryEntry } from './use-joutio-query.js'

/** Changement optimiste d'une donnée en cache, écrit dès l'envoi de la commande ; créé par `optimistic` ou `optimisticPage`. */
export interface OptimisticChange {
  readonly queryKey: QueryKey
  readonly apply: (data: unknown) => unknown
}

/**
 * Changement optimiste d'une ressource du catalogue, typé par sa requête : écrit dans sa valeur, sans toucher à sa
 * version, puis remplacé par l'événement que la commande produit. Sans effet sur une ressource absente du cache.
 */
export const optimistic = <Payload, Event extends QueryEvent>(
  query: JoutioQuery<Payload, Event>,
  key: string,
  apply: (payload: NoInfer<Payload>) => NoInfer<Payload>,
): OptimisticChange => ({
  queryKey: queryEntryKey(query.name, key),
  apply: (data) => {
    const entry = data as QueryEntry<Payload> | undefined
    return entry?.payload == null ? entry : { ...entry, payload: apply(entry.payload) }
  },
})

/** Changement optimiste d'une lecture REST affichée (page, préférences), par sa clé typée. */
export const optimisticPage = <Data>(
  queryKey: DataTag<QueryKey, Data, Error>,
  apply: (data: NoInfer<Data>) => NoInfer<Data>,
): OptimisticChange => ({ queryKey, apply: (data) => (data === undefined ? data : apply(data as Data)) })

export interface JoutioCommandOptions<Body> {
  /** Changements visibles dès l'envoi, sur les données que la commande écrit. */
  readonly optimistic?: (body: Body) => readonly OptimisticChange[]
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

/** Envoie une commande du catalogue : `POST /api/commands/<nom>`, réponse `{ id }`. */
export const sendJoutioCommand = <Body, Result extends CommandResult = CommandResult>(
  http: HttpClient,
  command: JoutioCommand<Body, Result>,
  body: Body,
) => http.post<Result>(`/api/commands/${segment(command.name)}`, body === undefined ? {} : { body })

const send = sendJoutioCommand

/** Un changement écrit : la donnée d'avant (pour le retour arrière) et celle écrite. */
export interface Placed {
  readonly queryKey: QueryKey
  readonly previous: unknown
  readonly written: unknown
}

/**
 * Écrit les changements optimistes d'une commande (`onMutate`) : les lectures en vol des données touchées sont annulées
 * pour ne pas les écraser, la donnée d'avant est gardée pour le retour arrière. Une donnée encore jamais lue n'est ni
 * annulée ni changée.
 */
async function place<Body>(client: QueryClient, options: JoutioCommandOptions<Body>, body: Body) {
  const changes = (options.optimistic?.(body) ?? []).filter(
    (change) => client.getQueryData(change.queryKey) !== undefined,
  )
  await Promise.all(changes.map((change) => client.cancelQueries({ queryKey: change.queryKey, exact: true })))
  return changes.map((change): Placed => {
    const previous = client.getQueryData(change.queryKey)
    return { queryKey: change.queryKey, previous, written: client.setQueryData(change.queryKey, change.apply) }
  })
}

/**
 * Commande refusée : chaque donnée reprend sa valeur d'avant. Si elle a changé depuis (un événement, une autre commande),
 * elle est relue plutôt que d'écraser ce changement.
 */
const restore = (client: QueryClient, placed: readonly Placed[] | undefined) =>
  placed?.forEach(({ queryKey, previous, written }) => {
    if (client.getQueryData(queryKey) === written) client.setQueryData(queryKey, previous)
    else void client.invalidateQueries({ queryKey, exact: true })
  })

/**
 * Une commande du catalogue du BFF (ADR 0002) : `POST /api/commands/<nom>`, réponse `{ id }`.
 *
 * Mutation optimiste standard de TanStack Query : le changement est écrit dans le cache dès l'envoi (`onMutate`). Échec :
 * retour à la valeur d'avant (`onError`). Succès : rien, l'événement que la commande produit remplace le changement par l'état
 * du serveur ; les listes qu'il touche sont rendues périmées par la requête de la ressource (`invalidates`). L'app passe
 * ses callbacks à `mutate`.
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
    onError: (_error, _value, placed) => restore(client, placed),
  })
}

/**
 * La même commande sur un lot d'ids (« Tout refuser ») : une commande par id (`toBody`), en parallèle, chacune avec ses
 * changements optimistes. Seuls les refusés reviennent ; s'il y en a, la mutation échoue en `PartialFailure` (`failed` :
 * leurs ids).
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
          const placed = await place(client, options, body)
          try {
            await send(http, command, body)
          } catch (error) {
            restore(client, placed)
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
