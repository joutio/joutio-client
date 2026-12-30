// Génère les types de l'API du serveur (écrans, actions, administration, records poussés) depuis son OpenAPI.
//
//   npm run contract                 → openapi.json de la release de joutio-server épinglée (package.json › joutio.server),
//                                      lue par `gh release download` (session gh, dépôt joutio/joutio-server)
//   npm run contract -- --file <p>   → un openapi.json local (joutio-server : `mvn test -Dtest=ContractTests`)
//
// Écrit src/core/api/contract.ts, commité : un écart avec le code casse `npm run typecheck`.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import openapiTS, { astToString } from 'openapi-typescript'

const root = new URL('..', import.meta.url)
const output = new URL('src/core/api/contract.ts', root)
const args = process.argv.slice(2)
const fileIndex = args.indexOf('--file')

let source
let origin
if (fileIndex >= 0) {
  const file = args[fileIndex + 1]
  if (!file) throw new Error('--file attend un chemin vers openapi.json')
  source = readFileSync(file, 'utf8')
  origin = `du fichier local ${file}`
} else {
  const { joutio } = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
  const version = joutio?.server
  if (!version) throw new Error('package.json › joutio.server : version de joutio-server à épingler')
  source = execFileSync(
    'gh',
    ['release', 'download', `v${version}`, '--repo', 'joutio/joutio-server', '--pattern', 'openapi.json', '--output', '-'],
    { encoding: 'utf8' },
  )
  origin = `de la release v${version} de joutio/joutio-server`
}

const document = JSON.parse(source)
const ast = await openapiTS(document)
const header = `// Généré par \`npm run contract\` depuis l'OpenAPI de joutio-server (${document.info?.version ?? '?'}). Ne pas éditer.\n\n`
writeFileSync(output, header + astToString(ast))
console.log(`contract.ts écrit ${origin} → ${fileURLToPath(output)}`)
