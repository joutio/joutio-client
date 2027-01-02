import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import { seekerNotice } from '../domain/seeker-notice.js'
import type { NotificationItem } from '../types.js'

const t: Translator = (key, values) => translate('fr', key, values)

const seeker = (pseudonym: string, topic?: string) =>
  ({ player: { pseudonym }, topic: topic ? { name: topic } : null }) as NotificationItem['seekers'][number]
const notice = (...seekers: NotificationItem['seekers']) => seekerNotice({ seekers, actor: null, topic: null }, t)

describe('seekerNotice', () => {
  it('nomme le dernier arrivé, puis les autres, et leurs sujets', () => {
    const [hugo, idriss] = [seeker('Hugo', 'Volcans'), seeker('Idriss')]
    expect(notice(idriss)).toEqual({ title: 'Idriss cherche une partie', body: 'Sujet au hasard' })
    expect(notice(hugo, idriss)).toEqual({
      title: 'Hugo et Idriss cherchent une partie',
      body: 'Volcans · Sujet au hasard',
    })
    expect(notice(seeker('Léa', 'Cinéma'), hugo, idriss)).toEqual({
      title: 'Léa et 2 autres cherchent une partie',
      body: 'Cinéma',
    })
  })
})
