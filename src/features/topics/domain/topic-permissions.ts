import type { TeamRole, TopicPermissions } from '../../authoring/types.js'

/**
 * Droits d'un joueur sur un sujet, d'après son rôle dans l'équipe et son Premium : la règle de theme
 * (`TopicPermissions.forMember`). Un administrateur sans Premium agit en rédacteur ; ajouter des membres demande le
 * Premium. Le serveur reste autoritaire : ces droits ne servent qu'à l'affichage.
 */
export function topicPermissions(role: TeamRole | null | undefined, premium: boolean): TopicPermissions {
  const manager = role === 'CREATOR' || (role === 'ADMIN' && premium)
  return {
    role: role ?? null,
    canContribute: role != null,
    canManage: manager,
    canManageTeam: manager,
    canAddMembers: manager && premium,
  }
}
