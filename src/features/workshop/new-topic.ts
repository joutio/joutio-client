import { create } from 'zustand'
import type { ApiError } from '../../core/types/common.js'
import { QUOTA_PROBLEMS } from '../account/domain/premium.js'
import type { PlayerCard } from '../player/types.js'
import { toCreateRequest, type Localized, type QuestionDraft } from './domain/question-draft.js'
import { TITLE_LANGUAGES, tierTitlesOf, titlesDraft, type TitlesDraft } from './domain/titles.js'
import type { CreateTopicRequest, CreationQuotaItem, TeamRole, WorkshopTopicScreen } from './types.js'

/** Une question saisie avant l'enregistrement du sujet ; `key` la désigne tant qu'elle n'a pas d'identifiant. */
export interface NewTopicQuestion {
  key: string
  draft: QuestionDraft
}

export interface NewTopicMember {
  player: PlayerCard
  role: TeamRole
}

export interface NewTopicContent {
  names: Localized
  descriptions: Localized
  category: WorkshopTopicScreen['category']
  bannerUrl: string | null
  pictogramUrl: string | null
  titles: TitlesDraft
  questions: readonly NewTopicQuestion[]
  members: readonly NewTopicMember[]
}

interface NewTopic extends NewTopicContent {
  set: (content: Partial<NewTopicContent>) => void
  /** Sans `key`, une nouvelle question. */
  saveQuestion: (draft: QuestionDraft, key?: string) => void
  removeQuestion: (key: string) => void
  /** Ajoute ce joueur, ou change son rôle. */
  saveMember: (player: PlayerCard, role: TeamRole) => void
  removeMember: (playerId: string) => void
  /** Repart d'un sujet vide : à l'ouverture, à l'abandon et après l'enregistrement. */
  reset: () => void
}

const empty = (): NewTopicContent => ({
  names: { fr: '', en: '' },
  descriptions: { fr: '', en: '' },
  category: null,
  bannerUrl: null,
  pictogramUrl: null,
  titles: titlesDraft({}),
  questions: [],
  members: [],
})

let sequence = 0

/**
 * Le sujet en cours de création, gardé par le client : rien n'est envoyé avant « Enregistrer le brouillon », qui le crée
 * avec tout ce qui a été saisi (`createTopicRequest`).
 */
export const useNewTopic = create<NewTopic>()((set) => ({
  ...empty(),
  set: (content) => set(content),
  saveQuestion: (draft, key) =>
    set((state) => ({
      questions: key
        ? state.questions.map((question) => (question.key === key ? { key, draft } : question))
        : [...state.questions, { key: `q${(sequence += 1)}`, draft }],
    })),
  removeQuestion: (key) => set((state) => ({ questions: state.questions.filter((question) => question.key !== key) })),
  saveMember: (player, role) =>
    set((state) => ({
      members: state.members.some((member) => member.player.playerId === player.playerId)
        ? state.members.map((member) => (member.player.playerId === player.playerId ? { player, role } : member))
        : [...state.members, { player, role }],
    })),
  removeMember: (playerId) => set((state) => ({ members: state.members.filter((member) => member.player.playerId !== playerId) })),
  reset: () => set(empty()),
}))

const filled = (texts: Localized) =>
  Object.fromEntries(
    Object.entries(texts)
      .map(([language, text]) => [language, text.trim()])
      .filter(([, text]) => text !== ''),
  ) as Partial<Localized>

export function createTopicRequest(content: NewTopicContent): CreateTopicRequest {
  return {
    names: filled(content.names),
    descriptions: filled(content.descriptions),
    category: content.category,
    bannerUrl: content.bannerUrl,
    pictogramUrl: content.pictogramUrl,
    titles: Object.fromEntries(
      TITLE_LANGUAGES.map((language) => [language, tierTitlesOf(content.titles, language)] as const).filter(
        ([, titles]) => Object.keys(titles).length > 0,
      ),
    ),
    questions: content.questions.map(({ draft }) => toCreateRequest(draft)),
    members: content.members.map(({ player, role }) => ({ playerId: player.playerId, role })),
  }
}

/** Quelque chose a été saisi : quitter le perdrait. */
export function hasNewTopicContent(content: NewTopicContent): boolean {
  const request = createTopicRequest(content)
  return Boolean(
    Object.keys(request.names).length ||
      Object.keys(request.descriptions).length ||
      Object.keys(request.titles).length ||
      request.category ||
      request.bannerUrl ||
      request.pictogramUrl ||
      request.questions.length ||
      request.members.length,
  )
}

/**
 * Le refus qu'un brouillon de plus essuierait, à montrer dès « Créer un sujet » plutôt qu'après la saisie ; `null` s'il
 * est permis. Le serveur juge (`canDraft`).
 */
export const draftRefusalOf = (quota: CreationQuotaItem): ApiError | null =>
  quota.canDraft
    ? null
    : {
        message: QUOTA_PROBLEMS.drafts,
        type: QUOTA_PROBLEMS.drafts,
        context: { limit: quota.maxDraftTopics, premiumLimit: quota.premiumMaxDraftTopics },
      }
