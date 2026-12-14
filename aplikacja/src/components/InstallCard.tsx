import { useState } from 'react'
import { useInstall } from '../install'
import { Wafel } from './Wafel'
import { t } from '../i18n'

export function InstallCard() {
  const { installed, canPrompt, ios, prompt } = useInstall()
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem('install-hidden') === '1' } catch { return false }
  })
  const [howto, setHowto] = useState(false)
  if (installed || hidden || (!canPrompt && !ios)) return null
  const hide = () => { setHidden(true); try { localStorage.setItem('install-hidden', '1') } catch { /* ignoruj */ } }
  return (
    <div className="install-card">
      <Wafel mood="wave" size={48} />
      <div className="install-text">
        <b>{t('install.title')}</b>
        {howto ? (
          <span>{t('install.ios')}</span>
        ) : (
          <span>{t('install.sub')}</span>
        )}
      </div>
      <div className="install-btns">
        <button className="btn small" onClick={() => (canPrompt ? prompt() : setHowto(true))}>{t('install.btn')}</button>
        <button className="icon-btn" aria-label={t('common.hide')} onClick={hide}>✕</button>
      </div>
    </div>
  )
}
