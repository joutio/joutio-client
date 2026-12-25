import { QueryClient } from '@tanstack/react-query'
import { renderHook } from '@testing-library/react'
import { createElement, useSyncExternalStore, type ReactNode } from 'react'
import { vi } from 'vitest'
import type { HttpClient } from '../core/http.js'
import { queryClientDefaults } from '../core/query/client.js'
import type { Pushed, Realtime, RealtimeStatus } from '../core/realtime/realtime.js'
import { JoutioClientProvider } from '../core/runtime/context.js'

type Handler = (path: string, options?: { body?: unknown; query?: unknown }) => unknown

/**
 * Client HTTP de test : chaque verbe répond par `handlers[verb]` (valeur, promesse, ou exception levée) et garde ses
 * appels, pour vérifier qu'aucune lecture ne suit une commande.
 */
export function fakeHttp(handlers: Partial<Record<'get' | 'post' | 'put' | 'patch' | 'delete', Handler>> = {}) {
  const verb = (name: 'get' | 'post' | 'put' | 'patch' | 'delete') =>
    vi.fn(async (path: string, options?: { body?: unknown; query?: unknown }) => handlers[name]?.(path, options))
  return {
    get: verb('get'),
    post: verb('post'),
    put: verb('put'),
    patch: verb('patch'),
    delete: verb('delete'),
  } satisfies Record<keyof HttpClient, unknown>
}

/** Connexion de test : `push` simule un message d'une file ; `lose` et `reconnect`, une coupure et son retour. */
export function fakeRealtime() {
  const listeners = new Map<string, Set<(message: never) => void>>()
  const watchers = new Set<() => void>()
  let status: RealtimeStatus = 'idle'
  const change = (next: RealtimeStatus) => {
    status = next
    watchers.forEach((watcher) => watcher())
  }
  const realtime: Realtime = {
    open: () => change('online'),
    close: () => change('idle'),
    restart: vi.fn(),
    listen: (queue, listener) => {
      const set = listeners.get(queue) ?? new Set()
      listeners.set(queue, set.add(listener))
      return () => void set.delete(listener)
    },
    status: () => status,
    watch: (watcher) => {
      watchers.add(watcher)
      return () => void watchers.delete(watcher)
    },
  }
  return {
    realtime,
    push: (queue: keyof Pushed, message: unknown) =>
      listeners.get(queue)?.forEach((listener) => listener(message as never)),
    lose: () => change('reconnecting'),
    reconnect: () => change('online'),
  }
}

const NOW = Date.parse('2026-11-24T10:00:00Z')

/** Visibilité des écrans de test : `set(false)` masque l'écran, `set(true)` le ramène. */
export function fakeVisibility(initial = true) {
  let visible = initial
  const listeners = new Set<() => void>()
  return {
    useScreenVisible: () =>
      useSyncExternalStore(
        (listener) => {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        () => visible,
      ),
    set: (next: boolean) => {
      visible = next
      listeners.forEach((listener) => listener())
    },
  }
}

/** Rend un hook sous `JoutioClientProvider`, avec la politique de cache des apps et une horloge figée. */
export function renderWithJoutio<T>(
  hook: () => T,
  {
    http = fakeHttp(),
    realtime = fakeRealtime().realtime,
    client = createTestClient(),
    visibility = fakeVisibility(),
    strict = false,
  }: {
    http?: ReturnType<typeof fakeHttp>
    realtime?: Realtime
    client?: QueryClient
    visibility?: ReturnType<typeof fakeVisibility>
    /** Monté deux fois, comme en développement. */
    strict?: boolean
  } = {},
) {
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(JoutioClientProvider, {
      http: http as unknown as HttpClient,
      realtime,
      clock: () => NOW,
      useScreenVisible: visibility.useScreenVisible,
      useAppVisible: visibility.useScreenVisible,
      queryClient: client,
      children,
    })
  return { ...renderHook(hook, { wrapper, reactStrictMode: strict }), client, http }
}

function createTestClient() {
  return new QueryClient({
    defaultOptions: { ...queryClientDefaults, queries: { ...queryClientDefaults.queries, retry: false } },
  })
}
