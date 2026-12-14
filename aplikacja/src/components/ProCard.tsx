import { useState } from 'react'
import { dzialOtwarty, flatLessons } from '../content'
import { DARMOWE_DZIALY, konto, useRabat, wpiszKod } from '../konto'
import { useStore } from '../store'
import { fmtDate, fmtPln, t } from '../i18n'

export const PRO_KORZYSCI = () => [t('pro.benefit1'), t('pro.benefit2'), t('pro.benefit3')]

/** Zakup Akademii Pro albo aktywacja kodem firmy. Używane w Profilu i w okienku blokady działu. */
export function ProZakup({ compact = false }: { compact?: boolean }) {
  const { status: s, blad } = useRabat()
  const [kod, setKod] = useState('')
  const [czeka, setCzeka] = useState(false)
  const cena = s?.proCena ?? 249
  return (
    <div className="pro-zakup">
      {!compact && <p className="small">{t('pro.freeInfo', { n: DARMOWE_DZIALY })}</p>}
      <ul className="pro-lista">{PRO_KORZYSCI().map((k) => <li key={k}>{k}</li>)}</ul>
      {konto && s?.proUrl
        ? <a className="btn" href={s.proUrl}>{t('pro.buy', { price: fmtPln(cena) })}</a>
        : <a className="btn" href="/moje-konto/?akademia=1">{t('pro.login')}</a>}
      <p className="muted small">{t('pro.oneoff')}</p>
      {konto && (
        <form className="kod-form" onSubmit={async (e) => { e.preventDefault(); setCzeka(true); await wpiszKod(kod.trim()); setCzeka(false) }}>
          <input value={kod} onChange={(e) => setKod(e.target.value)} placeholder={t('pro.codePh')} aria-label={t('pro.codeAria')} />
          <button className="btn small ghost" disabled={!kod.trim() || czeka}>{t('pro.activate')}</button>
        </form>
      )}
      {blad && <p className="muted small" role="alert">{blad}</p>}
    </div>
  )
}

export function ProCard({ onCert }: { onCert: () => void }) {
  const { status: s } = useRabat()
  const st = useStore()
  const wszystkie = flatLessons.every((l) => dzialOtwarty(l.unitIndex) || st.done[l.id])
  return (
    <div className="card pro-card">
      <h2>{t('pro.title')} {s?.pro && <span className="pro-badge">{t('pro.active')}</span>}</h2>
      {s?.pro ? (
        <>
          <p className="small">{t('pro.full', { date: s.proDo ? fmtDate(s.proDo) : '' })}</p>
          <button className="btn small" disabled={!wszystkie} onClick={onCert}>{t('pro.cert')}</button>
          {!wszystkie && <p className="muted small">{t('pro.certLocked')}</p>}
        </>
      ) : <ProZakup />}
    </div>
  )
}
