import type { InvalidateQueryFilters } from '@tanstack/react-query'
import type { components, paths } from './contract.js'

/**
 * Le catalogue du BFF (ADR 0002), typé depuis son OpenAPI (`contract.ts`, généré par `npm run contract`) : une requête
 * sert une ressource (sa valeur, puis chaque nouvelle valeur entière), une commande l'écrit.
 */

type Schemas = components['schemas']

/** `rooms-by-player` → `RoomsByPlayer`, comme les noms de schéma du BFF. */
export type Pascal<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Capitalize<Head>}${Pascal<Tail>}`
  : Capitalize<S>

/** Valeur d'une requête : `GET /api/queries/<requête>/{key}`, et message de sa destination à chaque changement. */
export interface QueryValue<Payload> {
  query: string
  key: string
  /** Séquence du dernier événement appliqué par le service (compteur sans agrégat). */
  version: number
  payload: Payload
}

/** Une requête du catalogue. */
export interface JoutioQuery<Payload> {
  readonly name: string
  /** Type fantôme : jamais lu à l'exécution. */
  readonly payload?: Payload
  /**
   * Les lectures REST qu'un changement de la ressource `key` rend périmées (listes, lectures calculées) : relues tout de
   * suite si elles sont affichées, à leur prochaine ouverture sinon.
   */
  readonly invalidates?: (key: string) => readonly InvalidateQueryFilters[]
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

/** Noms des lectures ponctuelles du contrat. */
export type ReadName = {
  [P in keyof paths]: P extends `/api/queries/${infer Name}` ? (Name extends `${string}/{key}` ? never : Name) : never
}[keyof paths]

/** Paramètres d'une lecture, `Record<string, never>` sans paramètre. */
export type ReadParams<N extends ReadName> = paths[`/api/queries/${N}`] extends {
  get: { parameters: { query?: infer Params } }
}
  ? [NonNullable<Params>] extends [never]
    ? Record<string, never>
    : NonNullable<Params>
  : never

/** Réponse d'une lecture : un record, une liste ou une page ; absente (`204`) quand il n'y a rien à lire. */
export type ReadResult<N extends ReadName> = SchemaOf<`${Pascal<N>}QueryResult`>

/** Noms des commandes du contrat. */
export type CommandName = {
  [P in keyof paths]: P extends `/api/commands/${infer Name}` ? Name : never
}[keyof paths]

type SchemaOf<Name extends string> = Name extends keyof Schemas ? Schemas[Name] : never

/** La valeur d'une requête du contrat. */
export type QueryPayload<N extends QueryName> =
  SchemaOf<`${Pascal<N>}QueryValue`> extends { payload?: infer Payload } ? NonNullable<Payload> : never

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

/** Requête typée par le contrat : la feature déclare les lectures que ses changements touchent. */
export const catalogQuery = <N extends QueryName>(
  name: N,
  options: Pick<JoutioQuery<QueryPayload<N>>, 'invalidates'> = {},
): JoutioQuery<QueryPayload<N>> => ({ name, invalidates: options.invalidates })

/** Commande typée par le contrat. */
export const catalogCommand = <N extends CommandName>(name: N): JoutioCommand<CommandBody<N>> => ({ name })

/** Réponse d'une commande qui crée un agrégat : son `id` est toujours renvoyé. */
export type Created = CommandResult & { id: string }

/** Commande de création (salle, ticket, sujet, question) : la réponse porte l'`id` créé. */
export const catalogCreation = <N extends CommandName>(name: N): JoutioCommand<CommandBody<N>, Created> => ({ name })
