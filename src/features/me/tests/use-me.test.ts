// @vitest-environment jsdom
import { act, waitFor } from '@testing-library/react'
import type { QueryClient } from '@tanstack/react-query'
import { describe, expect, it } from 'vitest'
import { queryEntryKey, selectQueryPayload, type QueryEntry } from '../../../core/catalog/use-joutio-query.js'
import { deferred, fakeHttp, fakeRealtime, NOW, renderWithJoutio } from '../../../testing/joutio.js'
import type { ProfileResponse } from '../../profile/domain/profile-resource.js'
import type { BadgeProgressResponse, DuelProgressResponse } from '../../profile/domain/progression-resource.js'
import type { PlayerPopularityResponse } from '../../social/domain/player-popularity-resource.js'
import type { AccountResponse, ProfileSettingsResponse, RewardsResponse } from '../domain/account-resource.js'
import { useMe, usePseudonymAvailability } from '../hooks/use-me.js'
import { useEditProfile, useEditSettings } from '../hooks/use-me-mutations.js'

const account: AccountResponse = {
  userId: 'u1',
  email: 'nadia@joutio.dev',
  linkedSocialAccounts: [],
  createdAt: '2026-01-01T00:00:00Z',
  status: 'ACTIVE',
  suspension: null,
  premium: { source: 'MANUAL', premiumUntil: null, grantedBy: 'admin', grantedAt: '2026-01-02T00:00:00Z' },
  birthDate: null,
  termsVersion: '2026-11-15',
  termsAcceptedAt: '2026-01-01T00:00:00Z',
  version: 3,
}
const profile: ProfileResponse = {
  userId: 'u1',
  pseudonym: 'Nadia',
  avatarOptions: '{"seed":"nadia"}',
  country: null,
  bio: null,
  bannerUrl: null,
  equippedTitle: null,
  version: 4,
}
const settings: ProfileSettingsResponse = {
  userId: 'u1',
  language: 'fr',
  interests: ['HISTORY'],
  autoTrainOnTimeout: true,
  onboardingCompletedAt: null,
  version: 4,
}
const duels: DuelProgressResponse = {
  userId: 'u1',
  rating: 640,
  peakRating: 700,
  ratedGames: 12,
  wins: 7,
  draws: 0,
  losses: 3,
  currentWinStreak: 2,
  bestWinStreak: 4,
  bestScore: 1200,
  version: 9,
}
const badges: BadgeProgressResponse = {
  userId: 'u1',
  humanDuels: 10,
  humanWins: 7,
  currentWinStreak: 2,
  bestWinStreak: 4,
  perfectDuels: 0,
  fastAnswersTotal: 0,
  imageCorrectTotal: 0,
  xpByTopic: {},
  currentDayStreak: 7,
  longestDayStreak: 7,
  lastActiveDay: '2026-11-25',
  followersGained: 0,
  challengesSent: 0,
  badges: ['FIRST_WIN', 'ASSIDUITY_BRONZE'],
  version: 11,
}
const rewards: RewardsResponse = {
  userId: 'u1',
  rewards: [{ code: 'MICAH_AVATAR', source: 'BADGE', unlockedAt: '2026-11-25T10:00:00Z' }],
  version: 1,
}
const popularity: PlayerPopularityResponse = { userId: 'u1', following: 2, followers: 5, version: 6 }

const VALUES: Record<string, { version: number }> = {
  account,
  profile,
  'profile-settings': settings,
  'duel-progress': duels,
  'badge-progress': badges,
  rewards,
  'player-popularity': popularity,
}
const valueOf = (name: string) => ({
  query: name,
  key: 'u1',
  version: VALUES[name]?.version ?? 0,
  payload: VALUES[name],
})
const POLICY = { birthDateRequiredSince: null, termsVersion: '2026-11-15' }
const resources = () =>
  fakeHttp({ get: (path) => (path === '/api/me/account-policy' ? POLICY : valueOf(path.split('/')[3] ?? '')) })

const seed = (client: QueryClient) =>
  Object.keys(VALUES).forEach((name) =>
    client.setQueryData<QueryEntry<unknown>>(queryEntryKey(name, 'u1'), { value: valueOf(name), patches: [] }),
  )
const visible = <Payload>(client: QueryClient, name: string) => {
  const entry = client.getQueryData<QueryEntry<Payload>>(queryEntryKey(name, 'u1'))
  return entry ? selectQueryPayload(entry) : undefined
}

describe('useMe', () => {
  it('composes the account from its resources, read once each', async () => {
    const http = resources()
    const { result } = renderWithJoutio(() => useMe('u1'), { http, realtime: fakeRealtime().transport })
    await waitFor(() => expect(result.current.data).toBeDefined())
    expect(result.current.data).toMatchObject({
      userId: 'u1',
      email: 'nadia@joutio.dev',
      pseudonym: 'Nadia',
      premium: true,
      followersCount: 5,
      rewards: ['MICAH_AVATAR'],
      onboardingCompleted: true,
      progression: {
        rating: 640,
        badges: [{ code: 'FIRST_WIN', label: 'Première victoire' }, { code: 'ASSIDUITY_BRONZE' }],
      },
      termsUpToDate: true,
      birthDateRequired: false,
      stats: { played: 10, winPercent: 70 },
      limits: { pendingChallenges: 20 },
    })
    expect(http.get).toHaveBeenCalledTimes(8)
  })

  it('follows the events pushed by the server without reading again', async () => {
    const realtime = fakeRealtime()
    const http = resources()
    const { result } = renderWithJoutio(() => useMe('u1'), { http, realtime: realtime.transport })
    await waitFor(() => expect(result.current.data).toBeDefined())

    act(() =>
      realtime.push('/topic/queries/player-popularity/u1', {
        query: 'player-popularity',
        key: 'u1',
        version: 7,
        type: 'PlayerPopularityChangedEvent',
        payload: {
          userId: 'u1',
          source: 'FOLLOWER',
          sourceId: 'u9',
          counted: true,
          followers: 6,
          following: 2,
          changedAt: '2026-12-01T10:00:00Z',
        },
      }),
    )
    await waitFor(() => expect(result.current.data?.followersCount).toBe(6))
    expect(http.get).toHaveBeenCalledTimes(8)
  })

  it('reads the Premium right at the clock of the runtime', async () => {
    const http = fakeHttp({
      get: (path) => {
        if (path === '/api/me/account-policy') return POLICY
        const name = path.split('/')[3] ?? ''
        const premium = {
          source: 'MANUAL',
          premiumUntil: new Date(NOW - 1000).toISOString(),
          grantedBy: null,
          grantedAt: null,
        }
        return name === 'account' ? { ...valueOf(name), payload: { ...account, premium } } : valueOf(name)
      },
    })
    const { result } = renderWithJoutio(() => useMe('u1'), { http, realtime: fakeRealtime().transport })
    await waitFor(() => expect(result.current.data).toBeDefined())
    expect(result.current.data?.premium).toBe(false)
  })
})

describe('usePseudonymAvailability', () => {
  it('does not fetch while the value is empty', async () => {
    const http = fakeHttp()
    const { result } = renderWithJoutio(() => usePseudonymAvailability(''), { http })
    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'))
    expect(http.get).not.toHaveBeenCalled()
  })
})

describe('useEditProfile', () => {
  it('changes the profile resource, read by the account and the public sheet, without reading after', async () => {
    const pending = deferred<{ id: null; version: null }>()
    const http = fakeHttp({ post: () => pending.promise })
    const { result, client } = renderWithJoutio(() => useEditProfile('u1'), { http })
    seed(client)

    act(() => result.current.mutate({ pseudonym: 'Nadja', bio: 'Salut', country: 'FR' }))
    await waitFor(() =>
      expect(visible(client, 'profile')).toMatchObject({ pseudonym: 'Nadja', bio: 'Salut', country: 'FR' }),
    )
    expect(http.post).toHaveBeenCalledWith('/api/commands/edit-profile', {
      body: { pseudonym: 'Nadja', bio: 'Salut', country: 'FR' },
    })

    await act(async () => pending.resolve({ id: null, version: null }))
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(visible(client, 'profile')).toMatchObject({ pseudonym: 'Nadja' })
    expect(http.get).not.toHaveBeenCalled()
  })

  it('shows an emptied field as cleared', async () => {
    const http = fakeHttp({ post: () => new Promise(() => undefined) })
    const { result, client } = renderWithJoutio(() => useEditProfile('u1'), { http })
    seed(client)

    act(() => result.current.mutate({ bio: '' }))
    await waitFor(() => expect(visible(client, 'profile')).toMatchObject({ bio: null }))
  })
})

describe('useEditSettings', () => {
  it('switches the setting before the answer, and only this one goes back on error', async () => {
    const refused = deferred()
    const http = fakeHttp({
      post: (_path, options) =>
        (options as { body?: { autoTrainOnTimeout?: boolean } }).body?.autoTrainOnTimeout === false
          ? refused.promise
          : Promise.resolve({ id: null, version: null }),
    })
    const { result, client } = renderWithJoutio(
      () => ({ train: useEditSettings('u1'), language: useEditSettings('u1') }),
      {
        http,
      },
    )
    seed(client)

    act(() => result.current.train.mutate({ autoTrainOnTimeout: false }))
    await waitFor(() =>
      expect(visible<ProfileSettingsResponse>(client, 'profile-settings')?.autoTrainOnTimeout).toBe(false),
    )
    await act(async () => result.current.language.mutateAsync({ language: 'en' }))

    await act(async () => refused.reject(new Error('refused')))
    await waitFor(() => expect(result.current.train.isError).toBe(true))
    expect(visible(client, 'profile-settings')).toMatchObject({ autoTrainOnTimeout: true, language: 'en' })
  })
})
