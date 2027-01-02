# AGENTS.md — joutio-client

`@joutio/client` : **domaine client partagé** de Joutio, en TypeScript pur, consommé par `joutio-web` et
`joutio-mobile`. Un hook par écran du serveur, une action par endpoint, la mise en forme commune aux deux apps, écrits une
seule fois et testés. Décisions : ADR [0001](../../design/specs/decisions/0001-client-domain.md) (domaine),
[0002](../../design/specs/decisions/0002-client-i18n.md) (textes) ; côté serveur,
[architecture](../../docs/serveur/architecture.md).

Lire : `../../AGENTS.md`, puis [`docs/frontend/architecture.md`](../../docs/frontend/architecture.md), le contrat du
serveur ([`docs/api/`](../../docs/api/README.md)) et ses écrans ([`ecrans.md`](../../docs/api/ecrans.md)).

## Modèle

Le serveur sert des **écrans assemblés** (`GET /api/screens/…`), un **fil personnel de signaux** (`/user/queue/feed`,
`FeedSignal { type, ids }`), l'état du duel (`/user/queue/games`), des **actions REST** et des toasts
(`/user/queue/notifications`, `/user/queue/presence`) ; une seule valeur est poussée à tous, combien de joueurs attendent un adversaire (`/topic/searches`). La lib n'assemble rien et ne rejoue aucune règle d'un service :

- **Écran** : `useScreen(chemin, paramètres, { triggers, enabled })` (`core/screen`), une `useQuery` dont la clé est
  le chemin et ses paramètres, et `meta.triggers` les signaux qui la rendent périmée ; `useScreenPages` pour un écran
  paginé (`useInfiniteQuery`, `page` ajoutée à la requête, `pageOf` désigne la `SearchResponse` de l'écran,
  `MAX_PAGES` = 10). Un écran masqué ne se relit pas (`subscribed` = `useScreenVisible()` du runtime, ou
  `useAppVisible()` pour un écran de portée `app`, lu hors de toute route : l'entrée, la coque) ; il se relit à son
  retour s'il a été signalé entre-temps.
- **Temps réel** (`core/realtime`) :
  `createRealtime({ url, accessToken, stomp? })`, une connexion par appareil et cinq files fixes (`feed`,
  `notifications`, `games`, `presence`, et `searches`, commune à tous) ; `@stomp/stompjs` est une dépendance pair. `useRealtime()`, monté une fois par l'app
  connectée, ouvre au premier plan (et reste ouverte app cachée avec `background`, pour le web), relit les écrans à chaque connexion et sur signal (déclencheurs de `core/feed` :
  `ScreenTrigger`, un type ou `{ type, id }`), garde le dernier état de chaque duel et repart quand le réseau revient.
  `useConnectionStatus()` : `idle`, `connecting`, `online`, `reconnecting`, `offline`. Les déclencheurs de chaque écran
  sont ceux de [`ecrans.md`](../../docs/api/ecrans.md).
- **Action** : `useAction(méthode, chemin, renvoi?)` (`core/action`), une `useMutation` sans changement optimiste : le
  bouton attend la réponse, puis l'écran se relit sur le signal du fil que l'action provoque. Une création renvoie
  l'identifiant créé. Les hooks ne prennent pas de callbacks : l'app passe les siens à `mutate`. `useCommand(fonction)`
  : une commande hors du contrat du serveur, exécutée par l'app (la connexion par identity), sans lecture du cache. Son
  second argument (`onSuccess`, `onError`, `onSettled`) porte ce qui change d'écran : il s'applique après la durée
  minimale, encore en attente.
- **Attente visible** (`core/action/hold.ts`, seul mécanisme : aucun minuteur dans les apps) : l'attente d'une action ou
  d'une commande dure au moins `MIN_PENDING_MS` (500 ms), succès comme refus, toasts, navigation et fermetures compris.
  Pendant cette durée les relectures demandées par le fil attendent ; l'action ne rend la main qu'une fois les écrans
  relus arrivés (au plus 2 s de plus), pour ne jamais revenir à l'ancien libellé. Des actions enchaînées dans un même
  geste n'attendent qu'une fois. `immediate: true`, sans durée minimale : réponse à une manche, abandon, présence en
  salon et au résultat, annulation d'une recherche, lecture d'une notification, messages d'un chat et leur lecture, appareils push.
- Un écran peut se relire avant qu'un `mutate` rende la main : un retour qui doit survivre à la disparition de la ligne
  pressée passe par la promesse (`mutateAsync().then`), pas par les callbacks de `mutate`.
- **Contrat** : `core/api/contract.ts`, généré depuis l'OpenAPI de `joutio-server` (`npm run contract`, `ContractTests`),
  administration comprise, jamais édité. Typage par chemin (`ApiPath`, `ApiParams`, `ApiResponse`, `Schema<'Nom'>`) ; `request(http, méthode, chemin,
  { path, query, body, signal })` remplace les `{paramètres}` et joint une liste en `a,b`. Un écart avec le serveur casse
  `npm run typecheck`.

## Modules

Organisés par **feature**. Chaque feature : `types.ts` (alias des schémas du
contrat), `screens.ts` (un hook par écran, ses déclencheurs), `actions.ts` (un hook par endpoint d'action),
`domain/` (mise en forme pure, sans I/O ni React), `schema.ts` (formulaires Zod, messages = clés `i18n`), `tests/`.

| `@joutio/client/<sous-chemin>` | Contenu |
|---|---|
| `game` | Défis (`useChallengesScreen`, pages des reçus, triées par `CHALLENGE_SORTS` ; `openingSection` : l'onglet où s'ouvre Social ; `useSentChallenge` : un défi lancé suivi tant qu'il attend ; `useAcceptedChallenge` : un défi accepté suivi jusqu'à son salon), salle (`useRoomScreen`, écran ordinaire ; `useRoomPresence` : `{ refusal, retry }` ; `useRoomStart` : le départ annoncé et le temps pour annuler, qui court une fois l'arrivée jouée ; `roomRefusalOf`, `roomRefusalText`), appariement (`useMatchmakingScreen` : quitter avant l'issue l'annule ; `useSearchStart` : démarre la recherche une fois l'écran montré, avec un nouvel essai et la raison d'un échec ; `useSearchStop` : l'annule avant un entraînement, sauf adversaire trouvé entre-temps ; `useSearchesScreen` : ceux qui attendent, recherches et parties rapides, réunis par `waitingPlayersOf` ; `useSeekerDeck` : leur pile de cartes, passer, choisir, revoir, temps écoulé, vide tant qu'un adversaire trouvé occupe l'écran (`present`) ; `searchRefusalOf` : joueur déjà pris ou qui n'attend plus ; `useRoomDuel` : le duel d’un salon lancé, attendu sans le montrer, jusqu’à la manche 1 fixée ou l’abandon (`gameId` nul, raison par `duelAbortOf`), avec sa `progress` de 0 à 1 ; `useDuelReady` : dit le joueur prêt une fois le « VS » en place, le duel lu et la première image chargée), duel (`useDuelScreen` : écran, puis le plus récent des états lus et poussés), résultat (`useResultScreen` ; `useResultPresence` : dit à l'adversaire que le joueur le regarde) ; actions : défis (lancer, annuler, accepter, refuser, relancer), salles (créer, annuler, relancer), appariement (créer), réponse à une manche (`useAnswerRound`, renvoyée sauf 4xx), abandon ; domaine : arène (`arena.ts`), horloge, décompte, manche (`round.ts`), salon (`room.ts` : places, motif d'échec, relance possible, heure de départ), constantes du duel, `QUESTION_CHOICES`, `BotDifficulty` |
| `chat` | Le fil de deux joueurs, servi par les écrans du salon et du résultat (`chat`) : `useSendMessage(lieu)`, `useReadChat(lieu, fil)` (monté par l'écran du chat), `useChatBubble` (la dernière parole, en bulle) ; domaine : messages d'un côté ou de l'autre et leur heure (`chatMessagesOf`), textes (`messageText`, `quickReplyText`), raison de ne plus écrire (`chatNotice`), rappel de la partie (`roomRecap`, `resultRecap`), vignette d'une notification (`notificationEmoteOf`) ; un lieu est `{ roomId }` ou `{ gameId }` |
| `home` | Coque (`useShellScreen` : pastilles), Jouer et l'éclair (`useQuickMatch` : sa carte, s'il est visible, sur quel sujet, s'il est prévenu, combien d'autres sont là ; `useUpdateQuickMatchPreferences`, `useStartSeekerAlert`, `useStopSeekerAlert` ; `useQuickMatchPresence`, monté par l'écran Jouer seul : présent tant que l'écran est visible, connecté et touché depuis moins de 2 min, de retour dès que le joueur se rend de nouveau visible, et annonce l'adversaire ; textes `domain/quick-play`), Accueil (`useHomeScreen`), sujets suivis (`useFollowedTopicsScreen`) |
| `topics` | Catalogue (`useTopicsScreen` ; pour le staff, `useStaffTopicsScreen`, ses filtres cumulables et ce que chacun demande : `staffTopicQuery`, `STAFF_TOPIC_STATES`), fiche d'un sujet (`useTopicScreen`), classement (`useLeaderboardScreen`, 10 joueurs par page ; `rankBeyond` : la ligne du joueur classé plus loin) ; suivre, ne plus suivre ; `titleLabel` (titre saisi dans la langue du lecteur, sinon « Palier · Sujet » traduit), `MASTERY_TIERS` |
| `player` | Mon profil, édition, sujets joués, série, Coffre (`useCollectionScreen`), avatar, toutes les parties, titres, fiche d'un joueur, social, recherche (`useSearchScreen`, dès `MIN_SEARCH_LENGTH`), disponibilité d'un pseudonyme (`usePseudonymAvailability`, lue pour un pseudonyme valide), arrivée d'un joueur suivi (`useArrivalToasts(visible, toast)`) ; actions : profil (un champ par action, `DELETE` efface), équipement (avatar, titre), suivis, blocages, signalement ; domaine : nom d'un joueur, « Invité » sans compte (`playerName`, jamais `pseudonym` affiché tel quel là où un invité peut être), présence d'une ligne (`domain/presence` : `onlinePlayers`, `presenceLine`, avec la dernière présence d'un joueur hors ligne ; `presenceDot`), règles du pseudonyme (miroir de `Pseudonym`), badges (`badgeNameOf`, `badgeFamiliesOf`, `badgeUnlockTextOf` : tous leurs textes, d'après le code, le type et le compteur servis), Coffre (`cosmeticOf`, `cosmeticLookOf` pour un article gagné en partie, `traitCosmeticOf` pour une valeur de trait à gagner, `filteredCollection` : tri, filtres et recherche sur le catalogue servi en entier), série (`weekOf`, `streakHint`, `calendarOf`, `nextStreakMilestone`) ; schémas profil et signalement |
| `workshop` | Mes sujets, homonyme publié d'un nom (`useSameNameScreen`), mon sujet, équipe et candidats, questions, éditeur, modération, signalements d'une question et d'un signalement (lien de notification) : déclencheurs `{ WORKSHOP, id: sujet }`, `ACCOUNT` et `MODERATION` (staff seul) ; actions : sujet (un champ par action et par langue, publication ; pour le staff, fermeture et badge Officiel), équipe, question (un champ par action, une action par transition), signaler, clore le fil ; domaine : motifs et précision du signalement d'une question (`questionReportReasons`, `questionReportDetails`), brouillon de question et plan d'écriture (`buildQuestionPlan` : seuls les champs changés), titres par palier (`changedTitleLanguages` : une action par langue changée), sujet en cours de création gardé par le client (`useNewTopic`, `createTopicRequest` : rien n’est envoyé avant l’enregistrement), longueurs des champs, nom affiché et manques avant publication (`domain/topic`), signalements d'une question sous une même forme pour l'équipe et le staff (`teamDossier`, `staffDossier`) ; schémas |
| `moderation` | Staff : ce qui attend (`useModerationHomeScreen` ; `moderationWaiting` : leur somme, la pastille de Modération partout), tous les joueurs (`useModerationPlayersScreen`), dossier d'un joueur (`useStaffPlayerScreen` ; depuis un signalement, `usePlayerReportScreen`), ses signalements (`useStaffPlayerReportsScreen`) dossier d'une question (`useModerationQuestionScreen`), contenus notifiés, tous ou d'un sujet (`useContentNoticesScreen`), et l'un d'eux (`useContentNoticeScreen`), bugs signalés (`useBugReportsScreen`, `useBugReportScreen`), les images stockées (`useStaffMediaScreen`, `useStaffMediaObjectScreen`, suppression `useDeleteStaffMedia` ; volumes et total à purger `useStaffMediaStats`, `staffMediaPurgeable`, place prise par joueur `useStaffMediaUsageScreen`, purge `usePurgeStaffMedia` ; `domain/media` : filtres, tris, où sert une image, ce que dit sa suppression ; `staffStorage` : les lignes de Stockage) ; actions : suspendre (`useSuspendPlayer`, qui peut clore ses signalements dans la foulée : `reportsLeft` si seule cette clôture échoue), réactiver, clore un ou tous ses signalements (`useClosePlayerReports`), supprimer son compte (`useDeletePlayer`), donner et retirer Premium (`useGrantPremium`, `useRevokePremium` : web seulement, jamais importés par le mobile), décider d'un contenu notifié (`useDecideContentNotice`), dire un bug traité (`useCloseBugReport`) ; schémas de ces décisions, motifs et durées ; domaine (`domain/players`) : filtres cumulables et ce que chacun demande (`moderationPlayerQuery`), tris, sous-ligne, carte d'un signalement (`playerReportCard`), lignes de suspension et de Premium ; `domain/notices` : ligne d'un contenu notifié, adresse, et `noticeLink`, seule à dire si elle s'ouvre ; `domain/bugs` : ligne, état et contexte d'un bug |
| `account` | Entrée (`useSessionScreen`), notifications (boîte paginée ; toasts `useNotificationToasts(visible, toast)` : une fois chacun, selon `shouldToast`), réglages, joueurs bloqués ; actions : réglages, date de naissance, code puis suppression du compte, notifications et catégories, appareils push, signalement de contenu, signalement d'un bug (`useReportBug`) ; domaine : écran qu'ouvre une notification (`notificationTarget`, que chaque app traduit en route), texte des joueurs qui cherchent (`seekerNotice`), ce qu'un invité voulait faire (`GUEST_REASONS`, `guestReasonOf`), âge et date de naissance, refus de plafond (`quotaRefusalOf` : plafond atteint et `limit` du joueur ; `premiumOfferOf` : raison de l'accroche, `limit` et `premiumLimit` du refus, `null` si Premium ne le lève pas), noms des comptes liés (`linkedAccountNames`) ; schémas connexion, code, date de naissance, signalement de contenu (`guestContentNoticeSchema` : nom et e-mail d'un invité), signalement d'un bug |
| `core` | runtime (`JoutioClientProvider`, `useJoutio` : `http`, `realtime`, `clock`, `useScreenVisible`, `useAppVisible`), `HttpClient`, `segment()` ; `api`, `screen`, `feed`, `action` (le modèle ci-dessus) ; `query` (`createJoutioQueryClient` : `staleTime` 0, relecture au focus, pas à la reconnexion, `shouldRetry` jamais sur une 4xx) ; `realtime` (`createRealtime`, `useRealtime`, `useConnectionStatus`) ; `types` (`ApiError`, `Language`) |
| `core/errors` | `errorMessageOf(erreur, langue, titre?)` : ce que les apps disent d'une erreur (raison du refus, réseau, neutre) ; `PLAYER_PROBLEMS` (textes FR/EN exigés par le typage) et `OPERATOR_PROBLEMS`, comparés aux sources du serveur par `scripts/server-problems.test.mjs` dans le workspace |
| `core/geo` | pays ISO 3166-1 alpha-2 : liste, noms FR/EN embarqués, tri, recherche sans accents, drapeaux, et où est un pays sur la carte (`countryPosition`, la France par défaut) |
| `core/share` | liens universels `go.joutio.com` : construction et analyse |
| `core/i18n` | textes FR/EN des deux apps (`fr.ts` fait foi, `en.ts` typé), `translate`, `formatNumber`, `formatDate`, `dayLabel`, `pluralOf`, `tierKey`, `categoryKey`, `avatarLabel`. Préfixes : aucun (commun), `mobile.`, `ds.` |

L'entrée racine réexporte tout, sauf `i18n` (sous-chemin `@joutio/client/core/i18n` seulement). L'envoi d'un fichier
(`POST /api/media`, multipart) reste à chaque app.

## Règles

- **Aucune plateforme** (ADR 0001) : `react` (hooks uniquement) et `@tanstack/react-query`
  (peer) sont autorisés ; pas de `react-native`, `expo`, `vite`, ni `window`, `document`, `fetch`, `localStorage`,
  `navigator`, `WebSocket`. ESLint l'interdit. `lib: ["ES2023"]` sans DOM ; tests des modules purs en
  environnement `node`, tests de hooks en jsdom (`// @vitest-environment jsdom`) + `@testing-library/react`.
- Fonctions pures et types. Pas d'I/O ni d'horloge implicite : l'instant est un paramètre (`now`), ou `clock()` du
  runtime dans un hook, jamais `Date.now()`. Un module pur qui compose un texte reçoit le `t` de l'app.
- **L'app ne touche jamais au cache** : elle fournit le runtime et le `QueryClient` ; les hooks lisent tout par
  `useJoutio()`. Ni `http` ni le transport ne sont dans une clé.
- **Aucun optimiste, aucune invalidation après une action** : seul le fil rend un écran périmé.
- **Un écran, un hook** déclaré une fois dans sa feature, avec ses déclencheurs ; l'app n'écrit jamais un chemin.
- **Aucun assemblage** : ce que l'écran sert s'affiche tel quel ; la lib ne compose que la présentation (textes,
  calendrier, arène).
- `core` n'importe aucune feature (ESLint) ; entre features, imports directs du `types.ts` ou du `domain/`
  propriétaire.
- Aucun composant d'affichage (`.tsx`), aucun store, aucune navigation dans la lib.
- Un refus ajouté au serveur entre dans `core/errors` avec ses textes.
- Règles des hooks vérifiées par ESLint (`react-hooks/rules-of-hooks`, `@tanstack/query/exhaustive-deps`).
- Des codes sémantiques (`OR`, `SCIENCE`), jamais une couleur ou une valeur de design (elles vivent dans les jetons du
  lab).
- Imports relatifs avec l'extension `.js` (résolution `NodeNext`).
- Un contrat du serveur qui change est reporté **ici d'abord** (`npm run contract`), puis les apps montent de version.
- Une règle dupliquée d'un service pour l'affichage avant envoi (pseudonyme, âge, longueurs) suit le service à chaque
  évolution ; le serveur reste autoritaire.

## Commandes

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build      # dist/ : ESM + .d.ts
npm run format     # prettier (120 colonnes)
npm run contract   # contrat depuis l'OpenAPI de la release de joutio-server épinglée (package.json › joutio.server, gh)
npm run contract -- --file ../../services/joutio-server/target/openapi.json   # build local
```

Tests de hooks : `renderWithJoutio`, `fakeHttp` (compte les lectures), `fakeRealtime` (`push` un message d'une file, `lose`, `reconnect`),
`fakeVisibility` (`set(false)` masque l'écran), dans `src/testing/` (hors build). Un hook d'écran couvre :
relu sur son signal et pas sur un autre, pas relu masqué puis relu à son retour, relu à la reconnexion.

## Publication

- semantic-release à chaque push sur `main` (hors `*.md`), publication sur GitHub Packages. Ne
  jamais changer la version à la main.
- Jeton : `JOUTIO_GITHUB_TOKEN`, sinon le `GITHUB_TOKEN` du workflow (`packages: write`).
- Les apps pinnent une version publiée. Installation : `.npmrc` avec
  `@joutio:registry=https://npm.pkg.github.com` et un jeton `read:packages` (`~/.npmrc` via
  `make bootstrap`, `NODE_AUTH_TOKEN` en CI).
- **Commits sans ligne de co-auteur** dans ce dépôt.
