import { Client, ReconnectionTimeMode, type StompConfig } from '@stomp/stompjs'
import type { Schema } from '../api/types.js'

/** Ce que le serveur pousse, une file par genre : celles du joueur (`/user/queue/<nom>`), et `searches`, la même pour tous. */
export interface Pushed {
  feed: Schema<'FeedSignal'>
  notifications: Schema<'NotificationItem'>
  games: Schema<'DuelState'>
  /** Un joueur suivi vient d'arriver en ligne. */
  presence: Schema<'PlayerRowItem'>
  /** Quelqu'un cherche un adversaire, ou plus personne. */
  searches: Schema<'SearchesSignal'>
}

const DESTINATIONS = {
  feed: '/user/queue/feed',
  notifications: '/user/queue/notifications',
  games: '/user/queue/games',
  presence: '/user/queue/presence',
  searches: '/topic/searches',
} as const satisfies Record<keyof Pushed, string>

const QUEUES = Object.keys(DESTINATIONS) as (keyof Pushed)[]

/** `idle` : fermée ; `connecting` : première tentative ; `reconnecting` : perdue, elle se rétablit seule. */
export type RealtimeStatus = 'idle' | 'connecting' | 'online' | 'reconnecting'

export interface RealtimeOptions {
  url: string
  /** Le jeton du joueur, lu avant chaque connexion. */
  accessToken: () => string | null | Promise<string | null>
  /** Réglages de `@stomp/stompjs` propres à la plateforme. */
  stomp?: StompConfig
}

export type Realtime = ReturnType<typeof createRealtime>

/**
 * La connexion au serveur, une par appareil. Elle ne fait que recevoir : ses files sont toujours les mêmes, abonnées à
 * chaque connexion, et le joueur agit par HTTP. `@stomp/stompjs` tient les battements et rétablit la connexion.
 */
export function createRealtime({ url, accessToken, stomp }: RealtimeOptions) {
  const listeners = new Map<string, Set<(message: never) => void>>(QUEUES.map((queue) => [queue, new Set()]))
  const watchers = new Set<() => void>()
  let status: RealtimeStatus = 'idle'

  const change = (next: RealtimeStatus) => {
    if (status === next) return
    status = next
    watchers.forEach((watcher) => watcher())
  }

  const client = new Client({
    brokerURL: url,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,
    reconnectDelay: 1000,
    maxReconnectDelay: 5000,
    reconnectTimeMode: ReconnectionTimeMode.EXPONENTIAL,
    ...stomp,
    beforeConnect: async () => {
      client.connectHeaders = { Authorization: `Bearer ${await accessToken()}` }
    },
    onConnect: () => {
      // En ligne une fois chaque file ouverte chez le courtier : la relecture qui suit ne laisse aucun changement dans l'intervalle.
      let opening = QUEUES.length
      for (const queue of QUEUES) {
        client.watchForReceipt(queue, () => {
          opening -= 1
          if (opening === 0) change('online')
        })
        client.subscribe(
          DESTINATIONS[queue],
          ({ body }) => {
            const message = JSON.parse(body) as never
            listeners.get(queue)?.forEach((listener) => listener(message))
          },
          { receipt: queue },
        )
      }
    },
    onWebSocketClose: () => {
      if (client.active) change('reconnecting')
    },
  })

  return {
    open: () => {
      change('connecting')
      client.activate()
    },
    close: () => {
      change('idle')
      void client.deactivate({ force: true })
    },
    /** Repart tout de suite : le réseau vient de changer, ou le joueur touche « Réessayer ». */
    restart: () => {
      if (!client.active) return
      change('reconnecting')
      void client.deactivate({ force: true })
      client.activate()
    },
    /** Remet à `listener` chaque message d'une file ; rend l'arrêt de l'écoute. */
    listen: <Q extends keyof Pushed>(queue: Q, listener: (message: Pushed[Q]) => void) => {
      listeners.get(queue)?.add(listener)
      return () => void listeners.get(queue)?.delete(listener)
    },
    status: () => status,
    watch: (watcher: () => void) => {
      watchers.add(watcher)
      return () => void watchers.delete(watcher)
    },
  }
}
