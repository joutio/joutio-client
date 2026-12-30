// Hors `src/` : lit les sources du serveur avec Node, que la lib ne voit pas (`types: []`).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'
import { OPERATOR_PROBLEMS, PLAYER_PROBLEMS } from '../src/core/errors/problems.ts'

const SERVER = fileURLToPath(new URL('../../../services/joutio-server/src/main/java', import.meta.url))

/** Les URN écrits dans les sources, dont les codes de salon composés (`refusal(statut, "code", …)`). */
function serverProblems() {
  const sources = readdirSync(SERVER, { recursive: true, encoding: 'utf8' })
    .filter((path) => path.endsWith('.java'))
    .map((path) => readFileSync(`${SERVER}/${path}`, 'utf8'))
    .join('\n')
  const written = [...sources.matchAll(/"urn:joutio:([A-Za-z0-9]+(?::[A-Za-z0-9]+)+)"/g)].map((match) => match[1])
  const rooms = [...sources.matchAll(/refusal\(HttpStatus\.\w+, "(\w+)"/g)].map((match) => `room:${match[1]}`)
  return [...new Set([...written, ...rooms])].sort()
}

// La CI de la lib n'a pas les sources du serveur : la comparaison vaut dans le workspace.
it.skipIf(!existsSync(SERVER))('classe tous les refus du serveur, et aucun qui n’y soit plus', () => {
  expect([...PLAYER_PROBLEMS, ...OPERATOR_PROBLEMS].sort()).toEqual(serverProblems())
})
