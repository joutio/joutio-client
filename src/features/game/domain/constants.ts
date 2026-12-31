export const ROUNDS = 7
export const ROUND_SECONDS = 10

export const NORMAL_BASE_POINTS = 10
export const NORMAL_SPEED_BONUS = 10
export const BONUS_BASE_POINTS = 20
export const BONUS_SPEED_BONUS = 20

export const NORMAL_MAX = NORMAL_BASE_POINTS + NORMAL_SPEED_BONUS
export const BONUS_MAX = BONUS_BASE_POINTS + BONUS_SPEED_BONUS

export const MAX_SCORE = (ROUNDS - 1) * NORMAL_MAX + BONUS_MAX

/** Une bonne réponse plus rapide que ce seuil (temps retenu) compte comme rapide (`GameRules.FAST_ANSWER_SECONDS`). */
export const FAST_ANSWER_MS = 3_000

export const isBonusRound = (round: number): boolean => round === ROUNDS - 1

export const QUESTION_READ_MS = 2000
export const ANSWER_REVEAL_STAGGER_MS = 120

/** Entrée d'une carte réponse (jeton `motion.base` du lab). */
export const ANSWER_ENTER_MS = 500

/**
 * Apparition des 4 réponses après la révélation (module `game` du serveur, à garder égales) :
 * les cartes se cliquent dès leur entrée, le chrono de `ROUND_SECONDS` ne part qu'à la fin. Le serveur fixe donc
 * `answerDeadlineAt = revealedAt + ANSWERS_APPEAR_MS + ROUND_SECONDS`.
 */
export const ANSWERS_APPEAR_MS = 3 * ANSWER_REVEAL_STAGGER_MS + ANSWER_ENTER_MS

/**
 * Durée de la séquence du face-à-face (`VersusIntro`), purement présentationnelle : sa scène est en place à la moitié, et
 * c'est l'annonce de la manche 1 qui la recouvre.
 */
export const VS_DURATION_MS = 4150

/**
 * Temps laissé pour annuler une fois les deux joueurs dans le salon ; le serveur y ajoute celui de l'arrivée à l'écran
 * (`RoomRules`).
 */
export const ROOM_START_MS = 3000

/**
 * Le temps que le serveur laisse, depuis la création de la partie, pour que les deux joueurs se disent prêts ; au-delà
 * elle est annulée ([parties](docs/api/parties.md#duel)).
 */
export const READY_CAP_MS = 5000

/**
 * Durée de l'animation d'annonce d'une manche (`RoundIntro`) : celle que le serveur laisse entre `introAt` et `shownAt`.
 */
export const ROUND_INTRO_MS = 2400

/**
 * Retard (ms) au-delà duquel le client a raté le début d'un round : entrée sans animation.
 */
export const LATE_JOIN_MS = 500

/** Grâce (ms) avant de considérer une transition serveur attendue comme manquée. */
export const TRANSITION_GRACE_MS = 1_500

/** Délai sans écho serveur après envoi d'une réponse → rejouer l'historique REST. */
export const PENDING_ECHO_GRACE_MS = 3_000

/**
 * Délai (ms) avant de basculer sur l'écran de résultat après la fin de la partie : on laisse
 * la révélation du dernier round durer autant que la correction des autres, pour que la jauge de score, le compteur et les couleurs des cases aient
 * le temps de se terminer.
 */
export const RESULT_DELAY_MS = 2500
