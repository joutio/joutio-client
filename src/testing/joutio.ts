import { QueryClient } from '@tanstack/react-query'
import { renderHook } from '@testing-library/react'
import { createElement, useSyncExternalStore, type ReactNode } from 'react'
import { vi } from 'vitest'
import type { HttpClient } from '../core/http.js'
import { queryClientDefaults } from '../core/query/client.js'
import type { RealtimeTransport } from '../core/realtime/transport.js'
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

/** Transport temps réel de test : `push` simule une trame, `reconnect` une reconnexion. */
export function fakeRealtime() {
  const listeners = new Map<string, Set<{ onMessage: (message: { body: string }) => void; onConnect?: () => void }>>()
  const transport: RealtimeTransport = {
    subscribe: (destination, onMessage, onConnect) => {
      const entry = { onMessage, onConnect }
      const set = listeners.get(destination) ?? new Set()
      set.add(entry)
      listeners.set(destination, set)
      onConnect?.()
      return () => set.delete(entry)
    },
  }
  return {
    transport,
    push: (destination: string, frame: unknown) =>
      listeners.get(destination)?.forEach((entry) => entry.onMessage({ body: JSON.stringify(frame) })),
    reconnect: () => listeners.forEach((set) => set.forEach((entry) => entry.onConnect?.())),
    subscribed: (destination: string) => (listeners.get(destination)?.size ?? 0) > 0,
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
    realtime = fakeRealtime().transport,
    client = createTestClient(),
    visibility = fakeVisibility(),
  }: {
    http?: ReturnType<typeof fakeHttp>
    realtime?: RealtimeTransport
    client?: QueryClient
    visibility?: ReturnType<typeof fakeVisibility>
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
  return { ...renderHook(hook, { wrapper }), client, http }
}

function createTestClient() {
  return new QueryClient({
    defaultOptions: { ...queryClientDefaults, queries: { ...queryClientDefaults.queries, retry: false } },
  })
}
