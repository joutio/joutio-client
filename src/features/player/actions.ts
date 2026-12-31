import { useAction } from '../../core/action/use-action.js'

/** Profil : un champ par action ; effacer, c'est `DELETE` sur le champ. */
export const useUpdatePseudonym = () => useAction('put', '/api/me/profile/pseudonym')
export const useUpdateBio = () => useAction('put', '/api/me/profile/bio')
export const useClearBio = () => useAction('delete', '/api/me/profile/bio')
export const useUpdateCountry = () => useAction('put', '/api/me/profile/country')
export const useClearCountry = () => useAction('delete', '/api/me/profile/country')
export const useUpdateBanner = () => useAction('put', '/api/me/profile/banner')
export const useClearBanner = () => useAction('delete', '/api/me/profile/banner')

/** Casier : porter ou ôter un avatar, un titre. */
export const useWearAvatar = () => useAction('put', '/api/me/loadout/avatar')
export const useTakeOffAvatar = () => useAction('delete', '/api/me/loadout/avatar')
export const useWearTitle = () => useAction('put', '/api/me/loadout/title')
export const useTakeOffTitle = () => useAction('delete', '/api/me/loadout/title')

/** Suivre un joueur, ne plus le suivre ; le bloquer, le débloquer ; le signaler. */
export const useFollowPlayer = () => useAction('put', '/api/me/following/{playerId}')
export const useUnfollowPlayer = () => useAction('delete', '/api/me/following/{playerId}')
export const useBlockPlayer = () => useAction('put', '/api/me/blocks/{playerId}')
export const useUnblockPlayer = () => useAction('delete', '/api/me/blocks/{playerId}')
export const useReportPlayer = () => useAction('post', '/api/players/{playerId}/reports')
