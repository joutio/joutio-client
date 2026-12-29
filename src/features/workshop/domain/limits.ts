/**
 * Longueurs des champs de l'atelier, choisies par la spec (`creation.md`) : plus courtes que ce que theme accepte (nom
 * 255, question 255, note 500), pour tenir sur les cartes et les écrans de duel. Le minimum de questions pour publier
 * vient de l'écran (`playable.minimum`).
 */
export const MAX_NAME = 40
export const MAX_DESCRIPTION = 500
export const MAX_QUESTION = 120
export const MAX_ANSWER = 60
/** Description d'image : courte, lue d'une traite par un lecteur d'écran (`ImageAlt` de theme). */
export const MAX_ALT = 125
export const MAX_REJECT = 280
/** Motif de fermeture d'un sujet par le staff (`ClosureReason`). */
export const MAX_CLOSURE = 500
/** Titre d'un palier (`TopicTitle` de theme). */
export const TITLE_MAX_LENGTH = 40
/** Commentaire d'un signalement de joueur ou de question (`ReportComment`). */
export const MAX_REPORT_COMMENT = 500
