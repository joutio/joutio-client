import { useAction } from '../../core/action/use-action.js'

/** Réglages : langue, entraînement automatique. */
export const useUpdateLanguage = () => useAction('put', '/api/me/settings/language')
export const useUpdateAutoTrain = () => useAction('put', '/api/me/settings/auto-train')

/** Compte : date de naissance, code puis suppression. */
export const useUpdateBirthDate = () => useAction('put', '/api/me/account/birth-date')
export const useRequestDeletionCode = () => useAction('post', '/api/me/deletion-code')
export const useDeleteAccount = () => useAction('post', '/api/me/deletion')

/** Notifications : lire, supprimer, une ou toutes ; activer ou couper une catégorie. */
export const useReadNotification = () =>
  useAction('put', '/api/me/notifications/{notificationId}/read', { immediate: true })
export const useReadAllNotifications = () => useAction('put', '/api/me/notifications/read')
export const useDeleteNotification = () => useAction('delete', '/api/me/notifications/{notificationId}')
export const useDeleteAllNotifications = () => useAction('delete', '/api/me/notifications')
export const useEnableNotificationCategory = () => useAction('put', '/api/me/notification-categories/{category}')
export const useDisableNotificationCategory = () => useAction('delete', '/api/me/notification-categories/{category}')

/** Appareils push (mobile). */
export const useRegisterPushDevice = () =>
  useAction('put', '/api/me/push-devices/{installationId}', { immediate: true })
export const useUnregisterPushDevice = () =>
  useAction('delete', '/api/me/push-devices/{installationId}', { immediate: true })

/** Signaler un bug depuis l'app (Aide et à propos). */
export const useReportBug = () => useAction('post', '/api/bug-reports')

/** Signalement d'un contenu par un visiteur (DSA), connecté ou non. */
export const useSubmitContentNotice = () => useAction('post', '/api/public/content-notices')
