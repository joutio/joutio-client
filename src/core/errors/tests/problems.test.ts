import { describe, expect, it } from 'vitest'
import { errorMessageOf, PLAYER_PROBLEMS } from '../index.js'
import { problemsInEnglish } from '../problems.en.js'
import { problemsInFrench } from '../problems.fr.js'

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort()

describe('refus du serveur', () => {
  it('ont les mêmes {valeurs} en français et en anglais', () => {
    for (const problem of PLAYER_PROBLEMS)
      expect(placeholders(problemsInEnglish[problem][1]), problem).toEqual(placeholders(problemsInFrench[problem][1]))
  })
})

describe('errorMessageOf', () => {
  it('donne la raison du refus, avec ses données', () => {
    const error = { statusCode: 429, type: 'urn:joutio:challenge:quotaExceeded', context: { limit: 3 } }
    expect(errorMessageOf(error, 'fr', 'Échec')).toEqual({
      title: 'Limite de défis atteinte',
      text: 'Tu as atteint ta limite de 3 défis en attente.',
    })
  })

  it('ne parle de connexion que si la requête n’est pas arrivée', () => {
    expect(errorMessageOf({ network: true }, 'fr').text).toBe('Vérifie ta connexion, puis réessaie.')
    expect(errorMessageOf({ statusCode: 500 }, 'fr', 'Échec')).toEqual({
      title: 'Échec',
      text: 'Réessaie dans un instant.',
    })
    expect(errorMessageOf(new TypeError('bug'), 'en').title).toBe('Something went wrong')
  })
})
