import { useScreen } from '../../core/screen/use-screen.js'
import { useScreenPages } from '../../core/screen/use-screen-pages.js'

/** L'entrée : le joueur, sa langue, son Premium, et s'il est du staff. */
export const useSessionScreen = () =>
  useScreen('/api/screens/session', {}, { triggers: ['ACCOUNT', 'SETTINGS', 'PROFILE'], scope: 'app' })

/** La boîte de notifications, en pages. */
export const useNotificationsScreen = () =>
  useScreenPages(
    '/api/screens/notifications',
    {},
    {
      triggers: ['NOTIFICATIONS'],
      pageOf: (screen) => screen.notifications,
    },
  )

/** Réglages du compte. */
export const useSettingsScreen = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useScreen('/api/screens/settings', {}, { triggers: ['ACCOUNT', 'SETTINGS'], enabled })

/** Les joueurs bloqués, en pages. */
export const useBlockedPlayersScreen = () =>
  useScreenPages('/api/screens/settings/blocked', {}, { triggers: ['BLOCKS'], pageOf: (screen) => screen.players })
