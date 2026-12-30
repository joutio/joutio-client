import { z } from 'zod'
import type { Schema } from '../../core/api/types.js'
import { MAX_REPORT_COMMENT } from '../workshop/domain/limits.js'
import type { MessageKey } from '../../core/i18n/translate.js'
import { pseudonymIssue, type PseudonymIssue } from './domain/pseudonym.js'

/** Bio du profil, bornée comme par le module `player` du serveur. */
export const MAX_BIO = 300

export const PSEUDONYM_ISSUE_KEYS: Record<PseudonymIssue, MessageKey> = {
  tooShort: 'settings.pseudonymTooShort',
  tooLong: 'settings.pseudonymTooLong',
  firstLetter: 'settings.pseudonymFirstLetter',
  characters: 'settings.pseudonymCharacters',
}

/** Pseudonyme : règles de `domain/pseudonym` (la disponibilité se vérifie à part, côté serveur). */
export const pseudonymSchema = z
  .string()
  .trim()
  .superRefine((value, context) => {
    const issue = pseudonymIssue(value)
    if (issue) context.addIssue({ code: 'custom', message: PSEUDONYM_ISSUE_KEYS[issue] })
  })

/** Édition du profil : pseudonyme, bio et pays (ISO 3166-1 alpha-2, ou aucun). */
export const profileSchema = z.object({
  pseudonym: pseudonymSchema,
  bio: z
    .string()
    .trim()
    .max(MAX_BIO, { error: 'form.tooLong' satisfies MessageKey }),
  country: z.string().length(2).nullable(),
})

export type PlayerReportReason = Schema<'ReportPlayerRequest'>['reasons'][number]

/** Signalement d'un joueur : au moins un motif, commentaire facultatif (`ReportComment`, 500). */
export const playerReportSchema = z.object({
  reasons: z
    .array(z.custom<PlayerReportReason>((value) => typeof value === 'string'))
    .min(1, { error: 'form.reasonRequired' satisfies MessageKey }),
  comment: z
    .string()
    .trim()
    .max(MAX_REPORT_COMMENT, { error: 'form.tooLong' satisfies MessageKey }),
})
