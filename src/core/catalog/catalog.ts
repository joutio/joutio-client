import type { InvalidateQueryFilters } from '@tanstack/react-query'
import type { components, paths } from './contract.js'

/**
 * Le catalogue du BFF (ADR 0002), typé depuis son OpenAPI (`contract.ts`, généré par `npm run contract`) : une requête
 * sert une ressource (sa valeur, puis chaque nouvelle valeur entière, ou les événements d'une liste), une commande
 * l'écrit.
 */

type Schemas = components['schemas']

/** `rooms-by-player` → `RoomsByPlayer`, comme les noms de schéma du BFF. */
export type Pascal<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Capitalize<Head>}${Pascal<Tail>}`
  : Capitalize<S>

/** Valeur d'une requête : `GET /api/queries/<requête>/{key}`, et message de sa destination à l'ouverture. */
export interface QueryValue<Payload> {
  query: string
  key: string
  /** Séquence du dernier événement appliqué (compteur pour une liste). */
  version: number
  payload: Payload
}

/** Événement d'une requête, poussé sur `/topic/queries/<requête>/{key}` ; `type` discrimine `payload`. */
export interface QueryEvent<Type extends string = string, Payload = unknown> {
  query: string
  key: string
  /** `sequenceNumber` de l'événement : peut sauter (événements internes non publiés). */
  version: number
  type: Type
  payload: Payload
}

/**
 * Une requête du catalogue et son réducteur, pur, défini par la feature propriétaire. Le réducteur renvoie `null` quand
 * l'événement supprime la ressource (`Deleted`).
 */
export interface JoutioQuery<Payload, Event extends QueryEvent = QueryEvent> {
  readonly name: string
  readonly reduce: (payload: Payload, event: Event) => Payload | null
  /**
   * Les lectures REST qu'un changement de la ressource `key` rend périmées (listes, lectures calculées) : relues tout de
   * suite si elles sont affichées, à leur prochaine ouverture sinon. `event` : l'événement reçu, absent pour une valeur
   * entière poussée.
   */
  readonly invalidates?: (key: string, event?: Event) => readonly InvalidateQueryFilters[]
}

/** Options d'une requête du catalogue. */
export interface CatalogQueryOptions<Event extends QueryEvent> {
  readonly invalidates?: (key: string, event?: Event) => readonly InvalidateQueryFilters[]
}

/** Une commande du catalogue ; `Body` = `void` sans corps, `Result` : sa réponse. */
export interface JoutioCommand<Body, Result extends CommandResult = CommandResult> {
  readonly name: string
  /** Types fantômes : jamais lus à l'exécution. */
  readonly body?: Body
  readonly result?: Result
}

/** Réponse d'une commande : `id` de l'agrégat créé (salle, ticket, sujet, question), `null` sinon. */
export type CommandResult = Schemas['CommandResult']

/** Noms des requêtes du contrat. */
export type QueryName = {
  [P in keyof paths]: P extends `/api/queries/${infer Name}/{key}` ? Name : never
}[keyof paths]

/** Noms des commandes du contrat. */
export type CommandName = {
  [P in keyof paths]: P extends `/api/commands/${infer Name}` ? Name : never
}[keyof paths]

type SchemaOf<Name extends string> = Name extends keyof Schemas ? Schemas[Name] : never

/** `*Response` d'une requête du contrat. */
export type QueryPayload<N extends QueryName> =
  SchemaOf<`${Pascal<N>}QueryValue`> extends { payload?: infer Payload } ? NonNullable<Payload> : never

/** Union des événements d'une requête du contrat. */
export type QueryEventOf<N extends QueryName> = Extract<SchemaOf<`${Pascal<N>}QueryEvent`>, QueryEvent>

/**
 * Un corps du contrat où chaque champ nullable devient facultatif, à toute profondeur : absent, il part `null`
 * (inchangé, valeur par défaut).
 */
type Optional<Body> = Body extends readonly (infer Item)[]
  ? Optional<Item>[]
  : Body extends object
    ? { [K in keyof Body as null extends Body[K] ? never : K]: Optional<Body[K]> } & {
        [K in keyof Body as null extends Body[K] ? K : never]?: Optional<Body[K]>
      }
    : Body

/** Corps d'une commande du contrat, `void` sans corps. */
export type CommandBody<N extends CommandName> = `/api/commands/${N}` extends keyof paths
  ? paths[`/api/commands/${N}`] extends { post: { requestBody: { content: { 'application/json': infer Body } } } }
    ? Optional<Body>
    : void
  : never

/** Type d'erreur du BFF (`BffError`), à comparer au `type` d'un `ApiError`. */
export type BffErrorType = Schemas['BffErrorType']

/** Requête typée par le contrat : la feature fournit son réducteur et les lectures que ses changements touchent. */
export const catalogQuery = <N extends QueryName>(
  name: N,
  reduce: (payload: QueryPayload<N>, event: QueryEventOf<N>) => QueryPayload<N> | null,
  options: CatalogQueryOptions<QueryEventOf<N>> = {},
): JoutioQuery<QueryPayload<N>, QueryEventOf<N>> => ({ name, reduce, invalidates: options.invalidates })

/**
 * Ressource unitaire typée par le contrat (avenant ADR 0002 du 2026-12-01) : le serveur pousse sa valeur entière à
 * chaque changement, aucun événement à appliquer.
 */
export const catalogResource = <N extends QueryName>(
  name: N,
  options: CatalogQueryOptions<never> = {},
): JoutioQuery<QueryPayload<N>, never> => ({
  name,
  reduce: (payload) => payload,
  invalidates: options.invalidates,
})

/** Commande typée par le contrat. */
export const catalogCommand = <N extends CommandName>(name: N): JoutioCommand<CommandBody<N>> => ({ name })

/** Réponse d'une commande qui crée un agrégat : son `id` est toujours renvoyé. */
export type Created = CommandResult & { id: string }

/** Commande de création (salle, ticket, sujet, question) : la réponse porte l'`id` créé. */
export const catalogCreation = <N extends CommandName>(name: N): JoutioCommand<CommandBody<N>, Created> => ({ name })
