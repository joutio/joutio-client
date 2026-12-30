import type { AbortSignalLike } from '../http.js'
import type { components, paths } from './contract.js'

/** Un record du contrat du serveur, par son nom de schéma (`Schema<'HomeScreen'>`). */
export type Schema<N extends keyof components['schemas']> = components['schemas'][N]

export type HttpMethod = 'get' | 'post' | 'put' | 'delete'

/** Les chemins du contrat qui répondent à `M`. */
export type ApiPath<M extends HttpMethod> = {
  [P in keyof paths]: [NonNullable<paths[P][M]>] extends [never] ? never : P
}[keyof paths]

type Operation<M extends HttpMethod, P extends ApiPath<M>> = NonNullable<paths[P][M]>

type ParametersOf<O, K extends 'path' | 'query'> = O extends { parameters: { [key in K]?: infer X } } ? X : never

type BodyOf<O> = O extends { requestBody?: { content: infer C } } ? C[keyof C] : never

/** Un champ d'options : absent quand l'opération n'en a pas, facultatif quand il l'est (ou que tout ce qu'il porte l'est), requis sinon. */
type Field<K extends string, T> = [T] extends [never]
  ? { [key in K]?: never }
  : [T] extends [undefined]
    ? { [key in K]?: never }
    : undefined extends T
      ? { [key in K]?: Exclude<T, undefined> }
      : object extends T
        ? { [key in K]?: T }
        : { [key in K]: T }

/** Paramètres de chemin, de requête et corps d'une opération, tirés du contrat. */
export type ApiParams<M extends HttpMethod, P extends ApiPath<M>> = Field<
  'path',
  ParametersOf<Operation<M, P>, 'path'>
> &
  Field<'query', ParametersOf<Operation<M, P>, 'query'>> &
  Field<'body', BodyOf<Operation<M, P>>>

type SuccessOf<O> = O extends { responses: infer R }
  ? { [S in keyof R]: S extends 200 | 201 | 202 | 204 ? R[S] : never }[keyof R]
  : never

type ContentOf<X> = X extends { content: { 'application/json': infer T } } ? T : void

/** La réponse d'une opération réussie ; `void` pour un `204`. */
export type ApiResponse<M extends HttpMethod, P extends ApiPath<M>> = ContentOf<SuccessOf<Operation<M, P>>>

/** Les options d'un appel : ses paramètres et l'annulation. */
export type ApiOptions<M extends HttpMethod, P extends ApiPath<M>> = ApiParams<M, P> & { signal?: AbortSignalLike }

/** `T`, ou rien du tout quand tous ses champs sont facultatifs (`mutate()` sans argument). */
export type OptionalWhenEmpty<T> = object extends T ? T | void : T
