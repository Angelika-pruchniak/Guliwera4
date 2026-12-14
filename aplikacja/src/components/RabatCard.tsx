import { useEffect, useState } from 'react'
import { konto, mnoznik, odbierzKupon, rabat, ustawZgode, useRabat, wyslijKolejke } from '../konto'
import { Progress } from './ui'
import { fmtDate, fmtNum, t } from '../i18n'

const PROGI: [number, number][] = [[4, 0.5], [8, 0.75], [14, 1]]

/** Rabat w sklepie guliwera4.pl za regularną naukę. */
export function RabatCard() {
  const { status: s, blad } = useRabat()
  const [kopiuj, setKopiuj] = useState(false)
  useEffect(() => { void wyslijKolejke() }, [])

  if (!konto) {
    return (
      <div className="card rabat">
        <h2>{t('rabat.title')}</h2>
        <p className="muted small">{t('rabat.loginText')}</p>
        <a className="btn small" href="/moje-konto/?akademia=1">{t('rabat.login')}</a>
      </div>
    )
  }
  if (!s) return <div className="card rabat"><h2>{t('rabat.title')}</h2><p className="muted small">{blad ?? t('common.loading')}</p></div>

  const nastepnyProg = PROGI.find(([d]) => s.aktywneDni < d)
  const dalej = rabat(s.lekcje + 1, s.wszystkie, s.aktywneDni)
  const k = s.kupon

  return (
    <div className="card rabat">
      <h2>{t('rabat.title')} <span className="rabat-proc">{s.rabat}%</span></h2>
      <p className="muted small">{t('rabat.desc', { max: s.rabatMax })}</p>

      <div className="rabat-wiersz"><span>{t('rabat.lessons')}</span><b>{s.lekcje} / {s.wszystkie}</b></div>
      <Progress value={s.lekcje / Math.max(1, s.wszystkie)} color="var(--coral)" />
      <div className="rabat-wiersz"><span>{t('rabat.days', { n: s.okno })}</span><b>{s.aktywneDni} · {t('rabat.mult', { m: fmtNum(mnoznik(s.aktywneDni)) })}</b></div>
      <Progress value={Math.min(1, s.aktywneDni / 14)} color="var(--lilac)" />

      <p className="small">
        {nastepnyProg
          ? t('rabat.toNext', { n: nastepnyProg[0] - s.aktywneDni, m: fmtNum(nastepnyProg[1]) })
          : t('rabat.full')}
        {s.lekcje < s.wszystkie && dalej > s.rabat && <> {t('rabat.nextLesson', { p: dalej })}</>}
        {s.dzisLekcji >= s.limitDzienny && <> {t('rabat.dailyLimit', { n: s.limitDzienny })}</>}
      </p>

      {k && k.aktualny && (
        <div className="kupon">
          <span className="muted small">{t('rabat.coupon', { p: k.procent, date: fmtDate(k.wazneDo) })}</span>
          <b className="kupon-kod">{k.kod}</b>
          <div className="row">
            <button className="btn small ghost" onClick={() => { void navigator.clipboard?.writeText(k.kod); setKopiuj(true) }}>{kopiuj ? t('rabat.copied') : t('rabat.copy')}</button>
            <a className="btn small" href={`${konto.koszyk}?gk_kupon=${encodeURIComponent(k.kod)}`}>{t('rabat.useCart')}</a>
            <a className="btn small ghost" href={konto.sklep}>{t('rabat.choosePdf')}</a>
          </div>
        </div>
      )}
      {s.moznaOdebrac && !(k && k.aktualny) && (
        <button className="btn" onClick={() => void odbierzKupon()}>{t('rabat.claim', { p: s.rabat })}</button>
      )}
      {!s.moznaOdebrac && s.rabat > 0 && s.nowyKuponOd && !(k && k.aktualny) && (
        <p className="muted small">{t('rabat.nextCoupon', { date: fmtDate(s.nowyKuponOd) })}</p>
      )}

      <label className="toggle">
        <span className="small">{t('rabat.consent')}</span>
        <input type="checkbox" checked={s.zgoda} onChange={(e) => void ustawZgode(e.target.checked)} />
      </label>
      {blad && <p className="muted small">{blad}</p>}
    </div>
  )
}
