import { QueryClientProvider, type QueryClient } from '@tanstack/react-query'
import { createContext, createElement, useContext, useMemo, type ReactNode } from 'react'
import type { HttpClient } from '../http.js'
import type { RealtimeTransport } from '../realtime/transport.js'

/** Ce que l'app fournit une fois, à la racine : HTTP, temps réel, horloge et visibilité de l'app et des écrans. */
export interface JoutioRuntime {
  http: HttpClient
  realtime: RealtimeTransport
  /** Instant courant en epoch ms (`Date.now` dans les apps, une horloge figée dans les tests). */
  clock: () => number
  /**
   * Hook de la plateforme : l'écran qui l'appelle est-il visible ? (focus de React Navigation sur mobile, onglet
   * visible sur le web). Un écran masqué ne se relit pas ; il se relit à son retour s'il a été signalé entre-temps.
   */
  useScreenVisible: () => boolean
  /**
   * Hook de la plateforme : l'app est-elle au premier plan ? Vaut pour les écrans de l'app entière (l'entrée, la
   * coque), lus hors de toute route.
   */
  useAppVisible: () => boolean
}

export interface JoutioClientProviderProps extends JoutioRuntime {
  queryClient: QueryClient
  children?: ReactNode
}

const JoutioContext = createContext<JoutioRuntime | null>(null)

/**
 * Racine de la lib : pose le `QueryClient` et le runtime. Les hooks de `@joutio/client` lisent tout ici ; l'app ne
 * touche jamais au cache.
 */
export function JoutioClientProvider({
  http,
  realtime,
  clock,
  useScreenVisible,
  useAppVisible,
  queryClient,
  children,
}: JoutioClientProviderProps) {
  const runtime = useMemo(
    () => ({ http, realtime, clock, useScreenVisible, useAppVisible }),
    [http, realtime, clock, useScreenVisible, useAppVisible],
  )
  return createElement(
    QueryClientProvider,
    { client: queryClient },
    createElement(JoutioContext.Provider, { value: runtime }, children),
  )
}

export function useJoutio(): JoutioRuntime {
  const runtime = useContext(JoutioContext)
  if (!runtime) throw new Error('JoutioClientProvider manquant')
  return runtime
}
