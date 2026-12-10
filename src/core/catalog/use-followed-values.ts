import { useMemo } from 'react'
import type { JoutioQuery } from './catalog.js'
import { useJoutioQueries } from './use-joutio-queries.js'

/**
 * Les éléments d'une liste lue, chacun suivi ensuite par sa requête : à la place de chaque élément, sa valeur courante,
 * `null` s'il a été supprimé. `undefined` tant que la liste n'est pas lue. `keyOf` doit être stable d'un rendu à l'autre.
 */
export function useFollowedValues<Payload extends { readonly version: number }>(
  query: JoutioQuery<Payload>,
  snapshots: readonly Payload[] | undefined,
  keyOf: (snapshot: Payload) => string,
): readonly (Payload | null)[] | undefined {
  const byKey = useMemo(() => new Map(snapshots?.map((snapshot) => [keyOf(snapshot), snapshot])), [snapshots, keyOf])
  const keys = useMemo(() => [...byKey.keys()], [byKey])
  const initial = (key: string) => {
    const snapshot = byKey.get(key)
    return snapshot && { query: query.name, key, version: snapshot.version, payload: snapshot }
  }
  const items = useJoutioQueries(query, keys, { initial })
  return useMemo(() => {
    if (snapshots === undefined) return undefined
    const current = new Map(items.map((item) => [item.key, item.data]))
    return snapshots.map((snapshot) => {
      const value = current.get(keyOf(snapshot))
      return value === undefined ? snapshot : value
    })
  }, [snapshots, items, keyOf])
}
