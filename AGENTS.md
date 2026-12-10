# AGENTS.md — joutio-client

`@joutio/client` : **domaine client partagé** de Joutio, en TypeScript pur, consommé par
`joutio-web` et `joutio-mobile` ; `joutio-web-console` n'en utilise que le cœur `core/catalog` (contrat, commandes,
lecture d'une ressource). Ce que les deux apps calculaient chacune de leur côté, écrit une
seule fois et testé. Décisions : ADR [0001](../../design/specs/decisions/0001-client-domain.md)
(domaine), [0002](../../design/specs/decisions/0002-client-i18n.md) (textes).

Lire : `../../AGENTS.md`, puis [`docs/frontend/architecture.md`](../../docs/frontend/architecture.md)
et le contrat du BFF ([`docs/api/`](../../docs/api/README.md)).

## Modules

`@joutio/client` est organisé par **feature** (avenant ADR 0001 du 2026-11-22) : une feature = unité qui possède
de la donnée serveur et des hooks ; un module = aide pure sans hook.

| `@joutio/client/<sous-chemin>` | Contenu |
|---|---|
| `game` | partie, manches, résultat : requête `game` (`GameResponse`, le record `Game` du domaine servi par game, réducteur `onGameEvent` sur ses `GameEvent`, comme `Game.apply` côté serveur), `Game.of` (vue de l'arène), arène (`Arena.sceneAt`), horloge (`ClockState`), règles du duel, `useGame(gameId)` (`null` tant que game ne la connaît pas, `refetch` pour le rattrapage), `useActiveGames(userId)` (`GET /api/games/active` à l'ouverture, puis chaque partie suivie par `game`), `useGameResult(gameId, userId)` (`gameResultOf` : résultat vu par le lecteur, composé avec le `game-reward` des deux joueurs, réducteur `onGameRewardEvent`, `duel-progress`, `topic-progress`, le sujet et l'adversaire ; participants `PLAYER_1`/`PLAYER_2` lus par `playerOf`/`opponentOf`, réponses par `answerOf`, contenu de la manche par `defaultContentOf`), `playerGameOf` (partie de l'historique orientée), commandes (réponse, abandon : partie finie en optimiste) |
| `rooms` | salles, défis compris (un défi est une salle `INVITED`) et appariement : requêtes `room` (`RoomResponse`, le record `Room` servi par matchmaking, réducteur `onRoomEvent` sur ses `RoomEvent`, comme `Room.apply` côté serveur ; participants `INITIATOR`/`INVITEE`/`GUEST` avec présence et relance, lus par `initiatorOf`, `secondOf`, `participantIn`, `isBotRoom` ; à la purge, l'état terminal reste affiché) et `matchmaking` (`MatchmakingResponse`, réducteur `onMatchmakingEvent`), étapes de préparation, relances (`reminderState(room, lecteur, maintenant)`, `invitationReminderDelay`), `roomFailureKind`, `opponentIdOf`, `canCancel`, sections de l'onglet Défis (`defisSections`), lectures `useRoom(roomId)`, `useMatchmaking(ticketId)` et `useMyRooms(userId)` (`GET /api/rooms` à l'ouverture, puis chaque salle suivie par `room`) et ses sélections `useDefis`, `useDefisBadge`, `useIncomingRematch`, refus d'entrée (`useJoinRefusal`), commandes du catalogue (défier, salon, bot, appariement et son annulation, accepter, refuser et annuler par lot, relancer ; une création renvoie l'`id`) |
| `authoring` | atelier : requêtes `topic-moderation` (réducteur `onTopicModerationEvent`, état entier) et `question-report-thread` (fil d'une question, clé `lecteur:question`, réducteur `onQuestionReportThreadEvent` qui retire le signalant comme `QuestionReportResponse.of`) ; lectures composées `useContributedTopics`, `useCreatedTopics`, `useWorkshopTodo` (`topic-moderation` des sujets gérés), `useWorkshop`, `useTeam` (équipe lue dans `topic.team`), `useReportQueue` (`GET /api/topics/{id}/reported-questions` à l'ouverture, puis chaque fil suivi ; `reportedQuestionOf` : signalements ouverts et historique des clos ; `snapshotDiffers` compare le contenu signalé, `contents` par langue) (`userId` passé par l'app) ; questions de l'atelier en page REST (`EditorQuestion` de theme, contenus par langue, lus en `QuestionEditorView` par `editorQuestionOf` ; `useTopicQuestions`, `READ_ON_OPEN`, changée en optimiste par `questionChange`/`questionRemoval` et par la réponse de l'enregistrement, `cache/workshop.ts`) ; commandes du catalogue, une par champ (créations ; sujet : `update-topic-name`/`-description`/`-titles` par langue, `-category`, `-image`, `-banner`, `-pictogram`, changements `withTopic*` de `domain/topic-edit.ts` ; question : une opération du plan par commande, `update-question-content` (contenu entier d'une langue), `update-question-correct-answer`, `update-question-image` ; publication ; équipe `useTeamChange` : `add-topic-member`, `update-topic-member-role`, `remove-topic-member` ; modération ; signalements de questions et de joueurs ; après correction une `resolve-question-report`, « clore sans modifier » une `dismiss-question-report` par signalement ouvert) en changements optimistes sur les ressources ; notification de contenu illicite en REST ; rôles, actions, brouillons, plan de modifications, signalements, plafonds, titres, schémas |
| `profile` | profil public : règles du pseudonyme et de la date de naissance, présence, progression (XP, Elo, badges, titres ; catalogue des badges `BADGES`, `badgeViewOf`), schémas pseudonyme/date de naissance, requêtes `profile` (`useProfile`, record `PlayerProfile`, réducteur `onProfileEvent`, un fait par champ ; titre porté `{ topicId, tier }`, clé `titleKeyOf`/`equippedTitleOf`), `duel-progress` (`useDuelProgress`, `onDuelProgressEvent` comme `DuelProgress.after`, `winStreak { current, best }`, `duelStatsOf` ; un changement fait relire toutes les lectures du profil du joueur), `badge-progress` (`useBadgeProgress`, `onBadgeProgressEvent` : seul `BadgeEarnedEvent` change les badges acquis, les comptages laissent la valeur), `presence` (`usePresence`, `onPresenceEvent`, `ONLINE|IN_GAME|OFFLINE`), `user-status` (`useUserStatus`, `onUserStatusEvent`, `null` sans statut, `isPremiumAt`, `isSuspendedAt`), `usePlayerRef` (profil + statut), fiche composée `usePlayerProfile(userId, lecteur)` (`composePlayer`, le bot `SYSTEM_USER_ID` réduit à son identité), lectures `/api/profiles/{id}/*` composées avec `topic`, `profile` et `user-status` (`useTitles`, `usePlayedTopics`, `useHistory` : `SearchResponse<Game>` orientée par `playerGameOf`) ; l'édition est dans `me` (`useUpdatePseudonym`…) |
| `me` | compte connecté : ressources `account` (record `User` d'identity, réducteur `onAccountEvent`), `profile-settings` (réducteur `onProfileSettingsEvent`, `onboardingCompletedAt`), `rewards` (débloquées seules, `onRewardsEvent` ; catalogue `REWARDS`, `rewardEntriesOf`) (`useAccount`, `useProfileSettings`, `useRewards`), règles du compte `GET /api/me/account-policy` (lues une fois ; `birthDateRequired`, `termsUpToDate`, `requiredTermsVersion` jugés ici), `useMe(userId)` qui compose `MeView` avec `profile`, `duel-progress`, `badge-progress` et `player-popularity` (`composeMe`, Premium effectif à l'heure du runtime), changements optimistes `profileChange`/`settingsChange`/`accountChange` (`cache/me.ts`), `useLiveSession(userId)` (monté une fois par l'app connectée : suit `duel-progress`, `player-popularity` et `notification-inbox`, qui font relire les listes du joueur), bloqués (`PlayerBlock`, `READ_ON_OPEN`), disponibilité du pseudonyme, schémas de connexion (e-mail, OTP) et d'édition du profil, petits hooks à `select` (`useIsPremium`…), une commande par champ, chacune son hook optimiste : profil (`useUpdatePseudonym`, `useUpdateAvatar`, `useUpdateBio`, `useUpdateCountry`, `useUpdateBanner`, `useUpdateEquippedTitle` avec `{ titleKey }`), réglages (`useUpdateLanguage`, `useUpdateInterests`, `useUpdateAutoTrain`), date de naissance, CGU, suppression ; code de suppression en REST |
| `premium` | limites du plan (`planLimits`), sujets gelés (`isFrozen`), problèmes de limite (`QUOTA_PROBLEMS`), accroches — logique pure, aucune lecture |
| `topics` | sujets : requêtes `topic` (record `Topic` servi par theme, équipe comprise, réducteur `onTopicEvent` comme `Topic.apply`, `null` à la suppression), `topic-popularity` et `topic-follow` (clé `topicFollowKey(joueur, sujet)`) (`useTopic`, `useTopicPopularity`), listes lues à l'ouverture puis chaque élément suivi, relues quand un événement les touche (`useFollowedTopics` : `GET /api/topics/followed`, relue par `topic-follow` ; `useMyTopics` : `GET /api/topics/mine`, rôle par `roleIn`, relue par `topic` à un changement d'équipe ou une suppression), cartes composées (`cardOf`, `overlayCard`, `useTopicCards`, `useFollowsAmong`), droits (`topicPermissions`, `useTopicPermissions` sur `topic` et `user-status`), catalogue paginé (fusion multi-univers ; « Mes sujets » composé de `useMyTopics`, `filterMyTopics`, `myTopicsFacets`), facettes, fiche (`useTopicOverview` : ressources, rang, progression, complétion), classements (`Board` : `SearchResponse<LeaderboardEntry>` en ids et XP de la période, et le rang du lecteur) composés avec `profile` (fiche + complets paginés), `topic-progress` (`onTopicProgressEvent`, clé `joueur:sujet`), commandes `follow-topic` / `unfollow-topic` (`topic-follow` et compteur d'abonnés sur `topic-popularity` en optimiste, sauf le tout premier suivi d'un sujet, sans ressource à changer ; suivis et catalogue filtré relus par `topic-follow`) ; `topic-progress` fait relire rang, complétion et classements du sujet |
| `search` | recherche globale (`useSuggestions`, terme temporisé par l'app) : `Suggestions { topicIds, playerIds }`, chaque ligne composée par l'app avec `useTopic` et `usePlayerRef` |
| `social` | requêtes `player-popularity` (`onPlayerPopularityEvent`, `countsOf` : zéro sans popularité), `player-follow` et `player-block` (clé `pairKey(a, b)`, réducteurs `onPlayerFollowEvent`, `onPlayerBlockEvent`), lien du lecteur composé de son suivi et des blocages dans les deux sens (`useRelation(lecteur, cible)`, `relationOf`), listes de personnes en pages d'ids dans l'ordre de suivi (`SearchResponse<PlayerFollow>` réduite au suiveur ou au suivi ; `useContacts`, `READ_ON_OPEN`, ni tri ni recherche, relues par `player-follow`, `player-popularity` et `player-block`) et carte d'une ligne composée de ses ressources (`useContactCard(joueur, lecteur)`), commandes `useFollowPlayer`, `useUnfollowPlayer`, `useBlockPlayer`, `useUnblockPlayer` (`player-follow`, `player-block` et `player-popularity` en optimiste, sauf sur une ressource jamais créée ; listes et bloqués relus par les événements) |
| `notifications` | inbox : page REST de `Notification` (`useNotifications(userId)`, `READ_ON_OPEN`, chaque ligne suivie ensuite par `notification`, clé `joueur:notificationId`), pastille `notification-inbox` (`useUnreadCount(userId)`, `unread`), préférences (`NotificationPreferences` : catégories désactivées, `preferencesOf`), `readPushedNotification` (fait `NotificationCreatedEvent`) (toast du flux `/topic/notifications/{userId}`), commandes (lire, tout lire, retirer, tout supprimer, préférence par `enable-`/`disable-notification-category` : pastille, notifications, page et préférences en optimiste) ; `notification-inbox` fait relire la page et les salles du joueur (défi reçu) |
| `home` | Accueil composé (`useHome(userId)` → `HomeView`) : rails « En ce moment » (`TRENDING`) et Nouveautés (`RECENT`) en pages du catalogue `READ_ON_OPEN`, sujets suivis par `useFollowedTopics`, « Pour toi » par `GET /api/topics/recommended` (intérêts de `profile-settings`, suivis exclus, `pickForYou`) ; cartes tenues par `topic` et `topic-popularity` |
| `onboarding` | recommandations de sujets (`GET /api/topics/recommended`, 3 par univers), commande de complétion |
| `core` | transverse : `JoutioClientProvider` et `useJoutio` (runtime : `http`, `realtime`, `clock`), `HttpClient` (`get`/`post`/`put`/`patch`/`delete` avec `{ body, query, signal }`), `AbortSignalLike`, `segment()` — les apps implémentent le client HTTP (`lib/api`) et le transport |
| `core/types` | contrats communs du BFF : `ApiError` (RFC 7807), `SearchResponse` (pages du SDK : `pageNumber`, `pageSize`, `sorts`…) et `SortResponse`, `Language` |
| `core/query` | politique du cache (`createJoutioQueryClient`, `shouldRetry`, `READ_ON_OPEN`), clés typées (`typed`), pagination (`pageQuery`, `nextPage`, `keepPreviousWhen`, `MAX_PAGES`), `useCommand` (appel REST hors catalogue : code de suppression, contenu illicite, connexion) |
| `core/realtime` | transport (`RealtimeTransport`, fourni au provider), `useSubscription` (éphémère : parse + handler + resynchronisation) |
| `core/catalog` | catalogue du BFF ([ADR 0002](../../docs/backend/decisions/0002-vues-servies-bff-passerelle.md)) : `contract.ts` (généré par `npm run contract`, ne pas éditer), types tirés du contrat (`QueryName`, `QueryPayload`, `QueryEventOf`, `CommandName`, `CommandBody`, `BffErrorType`), `catalogResource(nom)` (ressource unitaire en valeur entière), `catalogQuery(nom, réducteur, { invalidates })` (ressource à événements ; `invalidates(clé, événement)` : les lectures REST qu'un changement rend périmées), `catalogCommand(nom)` et `catalogCreation(nom)` (réponse `Created`, `id` toujours présent), `CommandBody` (champs nullables du contrat facultatifs, à toute profondeur), `sendJoutioCommand`, `useJoutioQuery(requête, clé)` (valeur lue une fois puis tenue par ses événements, `GET /api/queries/<requête>/{clé}` et `/topic/queries/<requête>/{clé}` ; `null` si absente ou supprimée ; un événement d'une ressource lue absente la fait relire ; un changement invalide les lectures déclarées par `invalidates`), `useJoutioQueries(requête, clés, { initial })` (les éléments d'une liste, un abonnement par clé) et `useJoutioCommand(commande, { optimistic })`, `useJoutioSend(valeur → sending(commande, corps), options)`, `useJoutioCommands(commande, id → corps, { optimistic })` (`POST /api/commands/<nom>`, changements `optimistic(requête, clé, changement)` sur une ressource et `optimisticPage(clé, changement)` sur une lecture REST, `PartialFailure` en lot) |
| `core/geo` | pays ISO 3166-1 alpha-2 : liste, noms FR/EN embarqués, tri, recherche sans accents, drapeaux |
| `core/share` | liens universels `go.joutio.com` : construction et analyse |
| `core/i18n` | textes FR/EN des deux apps (`fr.ts` fait foi, `en.ts` typé), `translate`, `formatNumber`, `formatDate`, `dayLabel`, `pluralOf`, `tierKey`, `categoryKey`, `avatarLabel` (dictionnaire de l'éditeur d'avatar, `avatar/`). Préfixes : aucun (commun), `mobile.`, `ds.` |

Dans chaque feature :

- `index.ts` : surface publique ;
- `types.ts` : **tout** le vocabulaire de types — états du domaine, commandes, DTOs du BFF du domaine, ré-exports ;
- `domain/` : modèles purs, sans I/O ni React. Un modèle qui réagit à des événements est une **classe** (`Game`,
  `Room`…) avec `static empty(…)` et une méthode par événement (`onGameEvent`, `onRoomEvent`…) ; les événements
  vivent dans `domain/<f>-event.ts` ; les règles et helpers purs dans des fichiers par sujet (`round.ts`,
  `room-view.ts`, `preparation.ts`…) ; pas de `utils/`, pas de fourre-tout ;
- `services/<f>-query.service.ts` : lectures REST (`getX`), `services/<f>-command.service.ts` : les rares appels
  d'écriture hors `useJoutioCommand` (REST hors catalogue, suite de commandes). Un service ne contient que des fonctions
  d'endpoints pures — **aucun type exporté** — et n'est pas exporté par l'`index.ts` ;
- `query/catalog.ts` : les ressources et commandes du catalogue de la feature ;
- `query/keys.ts` : **toutes** les clés de la feature, typées (`typed<T>()`), hiérarchiques (entité → portée → id →
  objet de filtres), et les clés de mutation ; `query/queries.ts` : les `queryOptions`/`infiniteQueryOptions` ;
- `hooks/use-<f>.ts` : lectures (`useQuery` sur les options, `select` pour les projections) ;
  `hooks/use-<f>-mutations.ts` : un hook par commande (`useJoutioCommand`, `useJoutioSend`, `useJoutioCommands`) ;
  les flux d'événements sont des hooks dédiés (`use-room-stream.ts`) ;
- `cache/` : changements optimistes sur les ressources et les pages REST ;
- `schema/<f>.schema.ts` : schémas Zod (messages = clés `i18n`), seulement où il y a des formulaires ;
- `tests/` : tous les tests de la feature.

**Propriété des DTOs** : un DTO du BFF appartient à la feature de son domaine (fiches `docs/api/`) — ex.
`UserRefView` → `profile`, `TopicCardView` → `topics`, `RoomResponse` → `rooms`. Les autres features
l'importent en `import type` depuis son `types.ts`, jamais de re-définition.

L'entrée racine réexporte tout, sauf `i18n` (sous-chemin `@joutio/client/core/i18n` seulement).

## Règles

- **Aucune plateforme** (ADR 0001, avenant 2026-11-22) : `react` (hooks uniquement) et `@tanstack/react-query`
  (peer) sont autorisés ; pas de `react-native`, `expo`, `vite`, ni `window`, `document`, `fetch`, `localStorage`,
  `navigator`, `WebSocket`. ESLint l'interdit. `lib: ["ES2023"]` sans DOM ; tests des modules purs en
  environnement `node`, tests de hooks en jsdom (`// @vitest-environment jsdom`) + `@testing-library/react`.
- Fonctions pures et types. Pas d'I/O ni d'horloge implicite : l'instant courant est un paramètre (`now`).
- **L'app ne touche jamais au cache** (avenant ADR 0001 du 2026-11-24) : `JoutioClientProvider` reçoit `http`,
  `realtime`, `clock` et le `QueryClient` ; les hooks les lisent par `useJoutio()`. Ni `http` ni le transport ne
  sont dans une clé de cache. Aucun timer, et l'horloge vient du runtime (`clock`), jamais de `Date.now()`.
- **Deux primitives temps réel seulement** : `useSubscription` (éphémère, sans historique) et `useJoutioQuery`
  (ressource du catalogue : valeur, puis valeur entière ou événements).
  Aucun `subscribe` main dans les features. Une ressource est déclarée dans la feature propriétaire
  (`catalogResource(nom)`, ou `catalogQuery(nom, réducteur)` pour une liste ou un agrégat, réducteur pur dans `domain/`), et son hook
  public est dans la feature, au-dessus de
  `useJoutioQuery`.
- **Toute écriture est une commande du catalogue** (`useJoutioCommand`) : mutation optimiste standard de TanStack
  Query. Le changement est écrit dans le cache au `onMutate` (`optimistic`, `optimisticPage`), la valeur d'avant
  revient à l'échec (relue si elle a changé entre-temps), rien au succès : l'événement produit par la commande, qui
  porte l'état entier, remplace le changement. Jamais de relecture ni d'invalidation après une commande : les listes
  sont invalidées par les événements (`invalidates`), jamais par le succès d'une commande. Les hooks ne prennent pas de
  callbacks : l'app passe les siens à `mutate`.
- **Contrat généré** : les DTOs du catalogue viennent de `contract.ts` (`npm run contract`, version du BFF épinglée
  dans `package.json` › `joutio.bff`, lue par `gh release download`), jamais écrits à la main. Un écart avec le BFF
  casse `npm run typecheck`.
- **Fraîcheur** : la politique est celle de `createJoutioQueryClient` ; aucun hook ne fixe `staleTime`, `retry` ni
  `refetchInterval`, sauf `READ_ON_OPEN` (`staleTime: 0`) : une lecture REST non vivante qu'un calcul du serveur
  change sans la pousser (rang, complétion, classement, historique, face-à-face, lectures du profil, accueil) est
  relue à chaque ouverture de son écran. Autres exceptions, toutes portées par TanStack (jamais un timer de la lib) : le renvoi d'une réponse de
  manche (`useAnswerQuestion`).
- **Listes paginées** : `infiniteQueryOptions({ queryKey, ...pageQuery(fetch | undefined) })`, jamais
  `getNextPageParam: nextPage` à côté d'un `skipToken` (TypeScript déduirait les pages du rappel de pagination).
- **Fin de partie** : aucun cache n'est touché. La partie (`game`, qui sort des parties en cours), les récompenses
  (`game-reward`), la progression dans le sujet (`topic-progress`), le compte, les duels et les badges sont poussés ; les
  lectures REST qu'ils touchent (historique, titres, sujets joués, rang, classements) sont invalidées par `duel-progress`
  et `topic-progress`, et relues à l'ouverture (`READ_ON_OPEN`). `useGameResult` dérive le résultat de la partie et le compose avec la récompense, le sujet et
  l'adversaire.
- `userId` est passé explicitement par l'app (lu dans sa session) ; un paramètre absent donne `skipToken` avec la
  clé de la même fabrique, jamais une clé contenant `''`.
- `core` n'importe aucune feature (ESLint) ; une feature qui écrit dans le cache d'une autre importe ses
  `query/keys.ts`, son `query/catalog.ts` ou son `cache/`.
- Aucun composant d'affichage (`.tsx`), aucun store, aucune navigation dans la lib.
- Règles des hooks vérifiées par ESLint (`react-hooks/rules-of-hooks`, `exhaustive-deps`) : jamais de hook après un
  `return` anticipé ; un hook à plusieurs modes (`useCatalogue` et « Mes sujets ») appelle tous ses hooks, puis choisit.
- Un service ne porte **aucun type** : le vocabulaire vit dans `types.ts`, les fonctions d'endpoints dans les
  services.
- Le serveur reste autoritaire (score, Elo, XP) : le client projette et affiche.
- Des codes sémantiques (`OR`, `SCIENCE`), jamais une couleur ou une valeur de design (elles
  vivent dans les jetons du lab).
- Imports relatifs avec l'extension `.js` (résolution `NodeNext`) ; entre features, `import type` direct depuis le
  `types.ts` propriétaire (jamais via l'`index.ts` barrel, pour éviter les cycles).
- Un contrat du BFF qui change est reporté **ici d'abord** (DTO dans la feature de son domaine), puis les apps
  montent de version.
- Une règle métier dupliquée d'un service (pseudonyme, âge) suit le service à chaque évolution.

## Commandes

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build      # dist/ : ESM + .d.ts
npm run format     # prettier (120 colonnes)
npm run contract   # types du catalogue depuis l'OpenAPI de la release du BFF épinglée (gh)
npm run contract -- --file ../../services/joutio-bff/joutio-bff-infrastructure/target/openapi.json   # build local
```

Tests de hooks : `renderWithJoutio`, `fakeHttp` (enregistre les GET : aucune lecture après une commande),
`fakeRealtime` et `deferred` (`src/testing/`, hors build). Chaque mutation couvre : changement visible avant la
réponse, aucun GET au succès, événement arrivé avant la réponse compté une fois, retour arrière (relecture si la
donnée a changé entre-temps), lot partiel.

## Publication

- semantic-release à chaque push sur `main` (hors `*.md`), publication sur GitHub Packages. Ne
  jamais changer la version à la main.
- Jeton : `JOUTIO_GITHUB_TOKEN`, sinon le `GITHUB_TOKEN` du workflow (`packages: write`).
- Les apps pinnent une version publiée. Installation : `.npmrc` avec
  `@joutio:registry=https://npm.pkg.github.com` et un jeton `read:packages` (`~/.npmrc` via
  `make bootstrap`, `NODE_AUTH_TOKEN` en CI).
- **Commits sans ligne de co-auteur** dans ce dépôt.
