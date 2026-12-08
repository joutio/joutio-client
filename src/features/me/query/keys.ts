import { typed } from '../../../core/query/keys.js'
import type { PseudonymAvailability } from '../../profile/types.js'
import type { AccountPolicy, PlayerBlock } from '../types.js'

/** Clés du compte connecté. */
export const meKeys = {
  all: ['me'] as const,
  blocked: () => typed<PlayerBlock[]>()(['me', 'blocked']),
  accountPolicy: () => typed<AccountPolicy>()(['me', 'account-policy']),
  pseudonymAvailability: (value: string) => typed<PseudonymAvailability>()(['me', 'pseudonym-availability', value]),
  mutations: {
    deletionCode: () => ['me', 'deletion-code'] as const,
  },
}
