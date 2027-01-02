import type { MessageKey, Translator } from '../../../core/i18n/translate.js'
import type { Schema } from '../../../core/api/types.js'

export type AlertDuration = Schema<'StartSeekerAlertRequest'>['duration']

/** Les durées de « Me prévenir », et leurs libellés : en toutes lettres dans la page, courts sur un bouton. */
export const ALERT_DURATIONS: readonly { value: AlertDuration; label: MessageKey; short: MessageKey }[] = [
  { value: 'HALF_HOUR', label: 'quickMatch.duration.HALF_HOUR', short: 'quickMatch.durationShort.HALF_HOUR' },
  { value: 'ONE_HOUR', label: 'quickMatch.duration.ONE_HOUR', short: 'quickMatch.durationShort.ONE_HOUR' },
  { value: 'TWO_HOURS', label: 'quickMatch.duration.TWO_HOURS', short: 'quickMatch.durationShort.TWO_HOURS' },
]

interface QuickPlay {
  visible: boolean
  alerted: boolean
  alertDuration: AlertDuration
  waiting: number
}

/** Combien d'autres joueurs sont dans Jouer : « 5 joueurs sont là ». */
export const presentText = (waiting: number, t: Translator) =>
  waiting === 0 ? t('quickMatch.none') : t(waiting === 1 ? 'quickMatch.one' : 'quickMatch.many', { count: waiting })

/** L'éclair, lu par un lecteur d'écran : « Jouer, on te prévient de chaque joueur qui cherche, 3 joueurs sont là ». */
export const quickPlayLabel = ({ alerted, waiting }: Pick<QuickPlay, 'alerted' | 'waiting'>, t: Translator) =>
  [
    t('nav.play'),
    alerted && t('nav.playAlerted'),
    waiting > 0 && t(waiting === 1 ? 'nav.playWaitingOne' : 'nav.playWaitingMany', { count: waiting }),
  ]
    .filter(Boolean)
    .join(', ')

/** « Me prévenir », ou « Activé · 30 min ». */
export const alertText = ({ alerted, alertDuration }: Pick<QuickPlay, 'alerted' | 'alertDuration'>, t: Translator) =>
  alerted
    ? t('quickMatch.alertOn', { duration: t(`quickMatch.durationShort.${alertDuration}`) })
    : t('quickMatch.alert')

/** Mon état en une ligne : « Invisible · prévenu 30 min ». */
export const presenceText = ({ visible, alerted, alertDuration }: Omit<QuickPlay, 'waiting'>, t: Translator) =>
  `${t(visible ? 'quickMatch.visible' : 'quickMatch.hidden')} · ${
    alerted
      ? t('quickMatch.statusAlerted', { duration: t(`quickMatch.durationShort.${alertDuration}`) })
      : t('quickMatch.statusQuiet')
  }`
