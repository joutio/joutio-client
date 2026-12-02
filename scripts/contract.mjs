// Génère les types du catalogue du BFF (ADR 0002) depuis son OpenAPI.
//
//   npm run contract                 → openapi.json de la release du BFF épinglée (package.json › joutio.bff),
//                                      lue par `gh release download` (session gh, dépôt privé joutio/joutio-bff)
//   npm run contract -- --file <p>   → un openapi.json local (BFF : `mvn test -Dtest=CatalogContractTest`)
//
// Écrit src/core/catalog/contract.ts, commité : un écart avec le code casse `npm run typecheck`.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import openapiTS, { astToString } from 'openapi-typescript'

const root = new URL('..', import.meta.url)
const output = new URL('src/core/catalog/contract.ts', root)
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
  const version = joutio?.bff
  if (!version) throw new Error('package.json › joutio.bff : version du BFF à épingler')
  source = execFileSync(
    'gh',
    ['release', 'download', `v${version}`, '--repo', 'joutio/joutio-bff', '--pattern', 'openapi.json', '--output', '-'],
    { encoding: 'utf8' },
  )
  origin = `de la release v${version} de joutio/joutio-bff`
}

const document = JSON.parse(source)
const ast = await openapiTS(document)
const header = `// Généré par \`npm run contract\` depuis l'OpenAPI du catalogue du BFF (${document.info?.version ?? '?'}). Ne pas éditer.\n\n`
writeFileSync(output, header + astToString(ast))
console.log(`contract.ts écrit ${origin} → ${fileURLToPath(output)}`)
