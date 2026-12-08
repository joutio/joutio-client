/**
 * `GET /api/suggestions?q=&limit=` : les ids des sujets et des joueurs trouvés. Chaque ligne se compose depuis ses
 * ressources : `topic` (`useTopic`) pour un sujet, `profile` et `user-status` (`usePlayerRef`) pour un joueur.
 */
export interface Suggestions {
  topicIds: string[]
  playerIds: string[]
}
