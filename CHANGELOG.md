## [0.5.0](https://github.com/joutio/joutio-client/compare/v0.4.1...v0.5.0) (2026-12-08)

### ⚠ BREAKING CHANGES

* **catalog:** the accepted option, QueryPatch and patch layering are removed;
QueryEntry is the served value itself; CommandResult is { id } (BFF 0.5.0).

### Bug Fixes

* **catalog:** export Placed so the mutation hooks can be declared ([f67bfc8](https://github.com/joutio/joutio-client/commit/f67bfc8f8d2875e2f9bd382847119d6ad96a8c0c))
* **catalog:** standard TanStack optimism and event-driven list invalidation ([6b31636](https://github.com/joutio/joutio-client/commit/6b3163649edfe61bf09168f82afbcbee80b57720))

## [0.4.1](https://github.com/joutio/joutio-client/compare/v0.4.0...v0.4.1) (2026-12-08)

### Performance Improvements

* **notifications:** return only the fields the inbox screens read ([9e7b021](https://github.com/joutio/joutio-client/commit/9e7b021927a4d0ddf3b0e89488d9995273bbf9d6))

## [0.4.0](https://github.com/joutio/joutio-client/compare/v0.3.0...v0.4.0) (2026-12-08)

### ⚠ BREAKING CHANGES

* **search:** read the suggestions as topic and player ids

### Bug Fixes

* **search:** read the suggestions as topic and player ids ([16bdbe8](https://github.com/joutio/joutio-client/commit/16bdbe88e41ceb4089d7644f2511a3cf3fc492fa))

## [0.3.0](https://github.com/joutio/joutio-client/compare/v0.2.0...v0.3.0) (2026-12-08)

### ⚠ BREAKING CHANGES

* follow accounts, progression and notifications through their domain queries

### Features

* follow accounts, progression and notifications through their domain queries ([55e2aed](https://github.com/joutio/joutio-client/commit/55e2aedb552276098175671ccf81c1f78a14467a))

## [0.2.0](https://github.com/joutio/joutio-client/compare/v0.1.0...v0.2.0) (2026-12-03)

### ⚠ BREAKING CHANGES

* room streams, rooms-by-player, topic-stats, topic-team,
topic-queue, topics-by-member and question-reports are removed.

### Features

* follow rooms, matchmaking and topics through their domain queries ([7192c5a](https://github.com/joutio/joutio-client/commit/7192c5a854acd2a7b545822eb7236db229c133c6))

## [0.1.0](https://github.com/joutio/joutio-client/compare/v0.0.1...v0.1.0) (2026-12-03)

### ⚠ BREAKING CHANGES

* **game:** useGameStream, Game.empty and onGameEvent on Game are
removed; useGameResult takes the reader id.

### Features

* **game:** follow games through the game query ([29fde00](https://github.com/joutio/joutio-client/commit/29fde001b0a5c5462149206f57cf35f6e5c463ab))

## [0.0.1](https://github.com/joutio/joutio-client/compare/v0.0.0...v0.0.1) (2026-12-02)

### Bug Fixes

* first release ([2f6702f](https://github.com/joutio/joutio-client/commit/2f6702f9d56a76aa500c9e51aabec14141fbe00c))
