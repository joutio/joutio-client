import { describe, expect, it } from 'vitest'
import { COUNTRY_CODES } from '../country-names.js'
import { countryPosition } from '../country-position.js'

describe('countryPosition', () => {
  it('place chaque pays du profil sur la carte', () => {
    for (const code of COUNTRY_CODES) {
      const { lon, lat } = countryPosition(code)
      expect(Math.abs(lon), code).toBeLessThanOrEqual(180)
      expect(Math.abs(lat), code).toBeLessThanOrEqual(90)
    }
    expect(countryPosition('jp').lon).toBeGreaterThan(130)
  })

  it('prend la France sans pays, ou pour un code inconnu', () => {
    expect(countryPosition(null)).toEqual(countryPosition('FR'))
    expect(countryPosition(undefined)).toEqual(countryPosition('FR'))
    expect(countryPosition('ZZ')).toEqual(countryPosition('FR'))
  })
})
