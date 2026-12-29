import { describe, expect, it } from 'vitest'
import { translate, type Translator } from '../../../core/i18n/translate.js'
import { noticeAddress, noticeLink, noticeSummary } from '../domain/notices.js'
import { decideContentNoticeSchema } from '../schema.js'
import type { ContentNoticeItem } from '../types.js'

const t: Translator = (key, values) => translate('fr', key, values)
const now = new Date(2026, 11, 29, 9)

const notice = {
  topic: null,
  contentUrl: 'https://exemple.com/page/1',
  notifierName: 'Claire Vasseur',
  receivedAt: new Date(2026, 11, 28, 22).toISOString(),
  decision: null,
  decidedAt: null,
} as ContentNoticeItem

describe('contenus notifiés', () => {
  it('se résument par leur cible et leur date', () => {
    expect(noticeSummary(notice, {}, t, 'fr', now)).toBe('exemple.com · Hier')
    const topic = { name: 'Harry Potter' } as ContentNoticeItem['topic']
    expect(noticeSummary({ ...notice, topic }, {}, t, 'fr', now)).toBe('Harry Potter · Hier')
  })

  it('nomment le notifiant dans un sujet, et la décision une fois prise', () => {
    const decided = { ...notice, decision: 'TOPIC_CLOSED', decidedAt: now.toISOString() } as const
    expect(noticeSummary(decided, { inTopic: true }, t, 'fr', now)).toBe(
      `Claire Vasseur · Sujet fermé · ${t('topic.today')}`,
    )
  })

  it("n'ouvrent qu'un lien http, jamais une phrase ni un autre protocole", () => {
    expect(noticeLink('https://exemple.com/a')).toBe('https://exemple.com/a')
    for (const address of ['Harry Potter, question 12', 'javascript:alert(1)', 'exemple.com/a', 'https://a b'])
      expect(noticeLink(address)).toBeUndefined()
    expect(noticeAddress('https://exemple.com/a')).toBe('exemple.com/a')
  })

  it('exigent une suite et un motif', () => {
    expect(decideContentNoticeSchema.safeParse({ decision: 'REJECTED', reason: '  ' }).success).toBe(false)
    expect(decideContentNoticeSchema.safeParse({ reason: 'Copie' }).success).toBe(false)
    expect(decideContentNoticeSchema.parse({ decision: 'REJECTED', reason: ' Copie ' }).reason).toBe('Copie')
  })
})
