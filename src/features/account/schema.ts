import { z } from 'zod'
import type { Schema } from '../../core/api/types.js'
import type { MessageKey } from '../../core/i18n/translate.js'
import { birthDateIssue } from './domain/age.js'

/** Code à usage unique reçu par e-mail (connexion, suppression du compte) : chiffres, longueur fixe. */
export const OTP_LENGTH = 6
/** Délai avant de pouvoir redemander un code. */
export const OTP_RESEND_SECONDS = 60

const key = (message: MessageKey) => ({ error: message })

/** Connexion par code : adresse e-mail. */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email(key('form.invalidEmail'))),
})

/** Code à usage unique : exactement `OTP_LENGTH` chiffres. */
export const otpSchema = z.object({
  code: z.string().regex(new RegExp(`^\\d{${OTP_LENGTH}}$`), key('form.otpIncomplete')),
})

/**
 * Date de naissance (`AAAA-MM-JJ`) au jour `today` : règles de `domain/age`. Le refus pour âge (`underage`) porte sa
 * propre clé : l'écran l'affiche en page d'arrêt, pas sous le champ.
 */
export const birthDateSchema = (today: string) =>
  z.object({
    birthDate: z.string().superRefine((value, context) => {
      const issue = birthDateIssue(value, today)
      if (issue)
        context.addIssue({
          code: 'custom',
          message: issue === 'underage' ? 'tooYoung.title' : 'account.birthDateInvalid',
        })
    }),
  })

export type ContentNoticeCategory = Schema<'SubmitContentNoticeRequest'>['category']

/** Motifs proposés pour signaler un contenu illicite, dans l'ordre d'affichage. */
export const CONTENT_NOTICE_CATEGORIES: readonly ContentNoticeCategory[] = [
  'COPYRIGHT',
  'IMAGE_RIGHTS',
  'IMPERSONATION',
  'OTHER_ILLEGAL',
]

/** Description d'un signalement de contenu : 20 à 4 000 caractères (`SubmitContentNoticeRequest` du serveur). */
export const CONTENT_NOTICE_MIN_DESCRIPTION = 20
export const MAX_NOTICE_DESCRIPTION = 4000

/** Signalement de contenu illicite (sujet) : catégorie, description motivée, déclaration de bonne foi. */
export const contentNoticeSchema = z.object({
  category: z.custom<ContentNoticeCategory>(
    (value) => CONTENT_NOTICE_CATEGORIES.includes(value as ContentNoticeCategory),
    key('form.required'),
  ),
  description: z
    .string()
    .trim()
    .max(MAX_NOTICE_DESCRIPTION, key('form.tooLong'))
    .min(CONTENT_NOTICE_MIN_DESCRIPTION, key('form.tooShort')),
  goodFaith: z.boolean().refine((value) => value, key('form.required')),
})

/** Le nom de qui signale sans compte (`SubmitContentNoticeRequest` du serveur). */
export const MAX_NOTICE_NAME = 160

/** Le même signalement par un invité : il donne son nom et l'adresse où lui répondre. */
export const guestContentNoticeSchema = contentNoticeSchema.extend({
  name: z.string().trim().max(MAX_NOTICE_NAME, key('form.tooLong')).min(1, key('form.required')),
  email: loginSchema.shape.email,
})

/** Description d'un bug : 10 à 2 000 caractères (`BugDescription` du serveur). */
export const BUG_MIN_DESCRIPTION = 10
export const MAX_BUG_DESCRIPTION = 2000

/** Signaler un bug : ce qui ne va pas et, facultative, l'adresse d'une capture d'écran déjà envoyée. */
export const bugReportSchema = z.object({
  description: z
    .string()
    .trim()
    .max(MAX_BUG_DESCRIPTION, key('form.tooLong'))
    .min(BUG_MIN_DESCRIPTION, key('form.tooShort')),
  screenshotUrl: z.string(),
})
