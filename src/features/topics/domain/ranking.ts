import type { LeaderboardRowItem } from '../types.js'

/** Le joueur classé plus loin que les rangs affichés ; `skipped` : les rangs passés avant lui, `null` s'il les suit. */
export interface RankBeyond {
  me: LeaderboardRowItem
  skipped: { from: number; to: number } | null
}

/** Ce qui ferme un classement après les rangs affichés, `null` si le joueur y figure déjà ou n'est pas classé. */
export function rankBeyond(rows: readonly LeaderboardRowItem[], me: LeaderboardRowItem | null): RankBeyond | null {
  const last = rows.at(-1)
  if (!last || !me || me.rank < last.rank || rows.some(({ player }) => player.playerId === me.player.playerId)) return null
  const from = last.rank + 1
  return { me, skipped: me.rank > from ? { from, to: me.rank - 1 } : null }
}
