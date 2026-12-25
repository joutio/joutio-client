import js from '@eslint/js'
import pluginQuery from '@tanstack/eslint-plugin-query'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

/** Garde-fous de l'ADR 0001 (avenant 2026-11-22) : `react` et `@tanstack/react-query` seulement, aucune plateforme. */
/** Les observateurs d'une clé partagent sa requête : un `skipToken` retirerait sa lecture à ceux qui sont actifs. */
const NO_SKIP_TOKEN = {
  name: '@tanstack/react-query',
  importNames: ['skipToken'],
  message: 'Utiliser `enabled` : un observateur inactif en skipToken casse la relecture des actifs.',
}

export default tseslint.config(
  { ignores: ['dist', '*.cjs'] },
  {
    // Scripts Node du dépôt (génération du contrat).
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly' } },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  pluginQuery.configs['flat/recommended'],
  {
    // Les hooks de la lib suivent les règles de React : même ordre à chaque rendu, dépendances complètes.
    files: ['src/**/*.ts'],
    plugins: { 'react-hooks': reactHooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error' },
  },
  {
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [NO_SKIP_TOKEN],
          patterns: [
            {
              group: [
                'react/*',
                'react-dom',
                'react-dom/*',
                'react-native',
                'react-native/*',
                'expo',
                'expo-*',
                'vite',
                'next',
                'next/*',
              ],
              message: 'Domaine partagé : ni plateforme ni renderer (ADR 0001).',
            },
            { group: ['@/*'], message: "Domaine autonome : aucun alias d'application." },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        'window',
        'document',
        'localStorage',
        'sessionStorage',
        'fetch',
        'navigator',
        'WebSocket',
      ],
    },
  },
  {
    // Le client HTTP et le transport temps réel viennent du runtime (`useJoutio`) : stables par nature, ils ne font pas
    // partie de la clé de cache. La règle `exhaustive-deps` les ignore.
    files: ['src/features/**/query/**', 'src/features/**/hooks/**', 'src/core/**/*.ts', 'src/sync/**/*.ts'],
    rules: {
      '@tanstack/query/exhaustive-deps': [
        'error',
        {
          allowlist: {
            types: ['HttpClient', 'RealtimeTransport', 'JoutioRuntime'],
            variables: ['http', 'realtime', 'clock'],
          },
        },
      ],
    },
  },
  {
    // Le socle ne connaît aucune feature : les dépendances vont des features vers `core`, jamais l'inverse.
    files: ['src/core/**/*.ts'],
    ignores: ['src/core/**/tests/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [NO_SKIP_TOKEN],
          patterns: [
            { group: ['**/features/**', '**/sync/**'], message: "core ne dépend d'aucune feature." },
            {
              group: [
                'react/*',
                'react-dom',
                'react-dom/*',
                'react-native',
                'react-native/*',
                'expo',
                'expo-*',
                'vite',
                'next',
                'next/*',
              ],
              message: 'Domaine partagé : ni plateforme ni renderer (ADR 0001).',
            },
            { group: ['@/*'], message: "Domaine autonome : aucun alias d'application." },
          ],
        },
      ],
    },
  },
)
