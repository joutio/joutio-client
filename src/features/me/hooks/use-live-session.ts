import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { notificationInboxQuery } from '../../notifications/query/catalog.js'
import { duelProgressQuery } from '../../profile/query/catalog.js'
import { playerPopularityQuery } from '../../social/query/catalog.js'

/**
 * Les ressources du joueur connecté qui signalent un changement de ses listes, suivies pendant toute la session : monté
 * une fois par l'app, sous `JoutioClientProvider`. Une partie finie (`duel-progress`) fait relire ses lectures de profil
 * (historique, titres, sujets joués), un nouvel abonné (`player-popularity`) ses listes de personnes, une notification
 * reçue (`notification-inbox`) l'inbox et ses salles (défi reçu). Sans session (`userId` absent), rien n'est suivi.
 */
export function useLiveSession(userId: string | null | undefined) {
  useJoutioQuery(duelProgressQuery, userId)
  useJoutioQuery(playerPopularityQuery, userId)
  useJoutioQuery(notificationInboxQuery, userId)
}
