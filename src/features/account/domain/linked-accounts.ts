import type { SettingsScreen } from '../types.js'

export type LinkedSocialAccount = SettingsScreen['linkedSocialAccounts'][number]

const NAMES: Record<LinkedSocialAccount, string> = { GOOGLE: 'Google', FACEBOOK: 'Facebook', TWITTER: 'X', GITHUB: 'GitHub', LINKEDIN: 'LinkedIn' }

/** « Google, Facebook » ; vide sans compte lié. */
export const linkedAccountNames = (accounts: readonly LinkedSocialAccount[]): string => accounts.map((account) => NAMES[account]).join(', ')
