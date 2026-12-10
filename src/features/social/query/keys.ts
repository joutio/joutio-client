import type { InfiniteData, QueryKey } from '@tanstack/react-query'
import { typed } from '../../../core/query/keys.js'
import type { SearchResponse } from '../../../core/types/common.js'
import type { ContactsList } from '../types.js'

export const contactKeys = {
  /** Toutes les listes de personnes (préfixe). */
  lists: () => ['contacts', 'list'] as const,
  list: (list: ContactsList) => typed<InfiniteData<SearchResponse<string>, number>>()(['contacts', 'list', list]),
  /** Paramètres d'une clé de `lists()`. */
  listOf: (key: QueryKey) => key[2] as ContactsList,
}
