import type { ModerationHomeScreen } from '../types.js'

/**
 * Ce qui attend une décision du staff : la pastille de Modération, partout où l'on y entre (Réglages, Profil, onglet Profil, rail).
 * Les images à purger n'en sont pas : la purge du jour s'en charge.
 */
export const moderationWaiting = ({ players, notices, bugs }: ModerationHomeScreen) => players + notices + bugs
