import type { QueryEventOf, QueryPayload } from '../../../core/catalog/catalog.js'

/** Le profil public d'un joueur en ressource (`profile`, ADR 0002) : pseudonyme, avatar, pays, bio, bannière, titre. */
export type ProfileResponse = QueryPayload<'profile'>
export type ProfileEvent = QueryEventOf<'profile'>

/** Réducteur de `profile` : chaque événement porte le profil entier. */
export const onProfileEvent = (_profile: ProfileResponse, event: ProfileEvent): ProfileResponse => event.payload.profile
