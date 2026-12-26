import { formatDate } from '../i18n/format.js'
import type { ApiError, Language } from '../types/common.js'
import { PLAYER_PROBLEMS, type PlayerProblem } from './problems.js'
import { problemsInEnglish } from './problems.en.js'
import { problemsInFrench } from './problems.fr.js'

const PREFIX = 'urn:joutio:'

const PROBLEMS = { fr: problemsInFrench, en: problemsInEnglish }

const GENERIC = {
  fr: {
    networkTitle: 'Pas de connexion',
    networkText: 'Vérifie ta connexion, puis réessaie.',
    unknownTitle: 'Quelque chose s’est mal passé',
    unknownText: 'Réessaie dans un instant.',
    suspendedUntil: 'La suspension se termine le {date}.',
  },
  en: {
    networkTitle: 'No connection',
    networkText: 'Check your connection, then try again.',
    unknownTitle: 'Something went wrong',
    unknownText: 'Try again in a moment.',
    suspendedUntil: 'The suspension ends on {date}.',
  },
}

export interface ErrorMessage {
  title: string
  /** Phrase qui se suffit à elle-même : description d'un toast ou d'un écran en échec. */
  text: string
}

type Failure = Partial<ApiError> & { suspendedUntil?: string }

const failureOf = (error: unknown): Failure => (typeof error === 'object' && error !== null ? (error as Failure) : {})

/** Le refus connu d'une erreur, ou `null` (réseau, erreur inconnue). */
export function problemOf(error: unknown): PlayerProblem | null {
  const type = failureOf(error).type
  return PLAYER_PROBLEMS.find((problem) => PREFIX + problem === type) ?? null
}

const dateOf = (iso: string, language: Language) =>
  formatDate(new Date(iso), language, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

function interpolate(text: string, values: Record<string, unknown>, language: Language): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = values[name]
    if (value === undefined) return match
    return name === 'remindableAt' ? dateOf(String(value), language) : String(value)
  })
}

/**
 * Ce qu'une erreur d'écran ou d'action dit au joueur, pour les deux apps : la raison du serveur quand il a refusé
 * (`urn:joutio:*`), « pas de connexion » seulement quand la requête n'est pas arrivée (`network`), sinon un message
 * neutre. `fallbackTitle` (« Le défi n'a pas pu être envoyé ») titre les deux derniers cas.
 */
export function errorMessageOf(error: unknown, language: Language, fallbackTitle?: string): ErrorMessage {
  const failure = failureOf(error)
  const generic = GENERIC[language]
  if (failure.network) return { title: fallbackTitle ?? generic.networkTitle, text: generic.networkText }
  const problem = problemOf(error)
  if (!problem) return { title: fallbackTitle ?? generic.unknownTitle, text: generic.unknownText }
  const [title, text] = PROBLEMS[language][problem]
  const sentence = interpolate(text, failure.context ?? {}, language)
  const until = failure.suspendedUntil
  return {
    title,
    text: until ? `${sentence} ${generic.suspendedUntil.replace('{date}', dateOf(until, language))}` : sentence,
  }
}
