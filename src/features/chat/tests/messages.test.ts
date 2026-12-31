import { describe, expect, it } from 'vitest'
import { translate } from '../../../core/i18n/index.js'
import type { Translator } from '../../../core/i18n/translate.js'
import { chatMessagesOf, chatNotice, messageText } from '../domain/messages.js'
import { chatOf, message } from './chat-fixture.js'

const t: Translator = (key, values) => translate('fr', key, values)

describe('chatMessagesOf', () => {
  it("dit de quel côté est chaque message, et l'heure avant une pause puis à la fin", () => {
    const chat = chatOf([message('m1', 'me', 0), message('m2', 'opponent', 60), message('m3', 'opponent', 600)])
    const messages = chatMessagesOf(chat, 'me', 'fr')
    expect(messages.map(({ from }) => from)).toEqual(['me', 'opponent', 'opponent'])
    expect(messages.map(({ time }) => time !== null)).toEqual([false, true, true])
  })
})

describe('messageText', () => {
  it('nomme une emote et écrit une réponse rapide', () => {
    expect(messageText({ emote: 'CLAP_EMOTE', quickReply: null }, t)).toBe('Bravo')
    expect(messageText({ emote: null, quickReply: 'PLAY_AGAIN' }, t)).toBe('On remet ça ?')
  })
})

describe('chatNotice', () => {
  it("dit pourquoi le joueur ne peut plus écrire, et rien s'il le peut", () => {
    expect(chatNotice(chatOf([]), 'Sofia', t)).toBeNull()
    expect(chatNotice(chatOf([], { status: 'REPLY_AWAITED' }), 'Sofia', t)).toBe(
      'Attends la réponse de Sofia pour continuer.',
    )
    expect(chatNotice(chatOf([], { status: 'ENDED' }), 'Sofia', t)).toBe('Cette discussion est terminée.')
  })
})
