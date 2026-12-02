import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import type { HttpClient } from '../../../core/http.js'
import { READ_ON_OPEN } from '../../../core/query/client.js'
import { pageQuery } from '../../../core/query/pages.js'
import { useJoutio } from '../../../core/runtime/context.js'
import { isPremiumAt, isSuspendedAt } from '../../profile/domain/player-resources.js'
import { playerStatusQuery, presenceQuery, profileQuery, progressionQuery } from '../../profile/query/catalog.js'
import type { PlayerCardView } from '../../profile/types.js'
import { relationKey } from '../domain/relation-resource.js'
import { getContactsPage } from '../services/contacts-query.service.js'
import type { ContactsList } from '../types.js'
import { contactKeys } from '../query/keys.js'
import { relationQuery } from '../query/catalog.js'

export const contactQueries = {
  list: (http: HttpClient, { userId, direction }: ContactsList) =>
    infiniteQueryOptions({
      queryKey: contactKeys.list({ userId, direction }),
      ...pageQuery(userId ? (page, signal) => getContactsPage(http, userId, direction, page, signal) : undefined),
      ...READ_ON_OPEN,
    }),
}

/** Abonnements ou abonnés d'un joueur, en pages d'ids (les plus récemment suivis d'abord), relus à l'ouverture. */
export function useContacts(list: ContactsList) {
  const { http } = useJoutio()
  return useInfiniteQuery(contactQueries.list(http, list))
}

/**
 * La carte d'une ligne de liste, composée des ressources du joueur et de la relation du lecteur, chacune tenue par ses
 * événements. `data` : `undefined` tant que le profil manque (joueur supprimé : la ligne disparaît).
 */
export function useContactCard(userId: string | undefined, viewerId: string | undefined) {
  const { clock } = useJoutio()
  const profile = useJoutioQuery(profileQuery, userId)
  const status = useJoutioQuery(playerStatusQuery, userId)
  const presence = useJoutioQuery(presenceQuery, userId)
  const progression = useJoutioQuery(progressionQuery, userId)
  const relation = useJoutioQuery(relationQuery, relationKey(viewerId, userId))
  const data = useMemo<PlayerCardView | undefined>(() => {
    if (!profile.data) return undefined
    const now = clock()
    return {
      userId: profile.data.userId,
      pseudonym: profile.data.pseudonym,
      avatarOptions: profile.data.avatarOptions,
      rating: progression.data?.rating ?? 0,
      following: relation.data?.following ?? false,
      presence: presence.data
        ? { userId: presence.data.userId, status: presence.data.status, lastSeenAt: presence.data.lastSeenAt }
        : null,
      suspended: status.data ? isSuspendedAt(status.data, now) : false,
      premium: status.data ? isPremiumAt(status.data, now) : false,
    }
  }, [profile.data, status.data, presence.data, progression.data, relation.data, clock])
  return { data, isLoading: profile.isLoading }
}
