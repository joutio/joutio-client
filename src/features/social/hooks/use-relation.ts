import { useMemo } from 'react'
import { useJoutioQuery } from '../../../core/catalog/use-joutio-query.js'
import { pairKey, relationOf, type Relation } from '../domain/relation-resource.js'
import { playerBlockQuery, playerFollowQuery } from '../query/catalog.js'

/**
 * Le lien de `viewerId` vers `targetId`, composé de trois ressources tenues par leurs événements : son suivi, son
 * blocage et celui de la cible. `data` : `undefined` tant que l'une n'est pas lue, ou sans lecteur ou sur soi.
 */
export function useRelation(viewerId: string | null | undefined, targetId: string | null | undefined) {
  const follow = useJoutioQuery(playerFollowQuery, pairKey(viewerId, targetId))
  const block = useJoutioQuery(playerBlockQuery, pairKey(viewerId, targetId))
  const blockedBy = useJoutioQuery(playerBlockQuery, pairKey(targetId, viewerId))
  const parts = [follow, block, blockedBy] as const
  const data = useMemo<Relation | undefined>(
    () =>
      follow.data !== undefined && block.data !== undefined && blockedBy.data !== undefined
        ? relationOf(follow.data, block.data, blockedBy.data)
        : undefined,
    [follow.data, block.data, blockedBy.data],
  )
  return {
    data,
    isError: parts.some((part) => part.isError),
    refetch: () => Promise.all(parts.map((part) => part.refetch())),
  }
}
