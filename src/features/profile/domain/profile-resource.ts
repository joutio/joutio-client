import type { QueryPayload } from '../../../core/catalog/catalog.js'

/** Le profil public d'un joueur en ressource (`profile`, ADR 0002) : pseudonyme, avatar, pays, bio, bannière, titre. */
export type ProfileResponse = QueryPayload<'profile'>
