import { konto } from '../konto'
import { useStore } from '../store'
import { Wafel } from '../components/Wafel'
import { fmtDate, t } from '../i18n'

export function Certyfikat({ onClose }: { onClose: () => void }) {
  const s = useStore()
  const imie = s.name || konto?.imie || ''
  const data = fmtDate(new Date())
  return (
    <main className="cert-wrap">
      <div className="cert">
        <Wafel mood="cheer" size={90} />
        <p className="cert-nad">{t('cert.over')}</p>
        <h1>{t('app.title')}</h1>
        <p>{t('cert.confirm')}</p>
        <h2>{imie || '________________'}</h2>
        <p>{t('cert.body')}</p>
        <p className="cert-data">{data} · Angelika Pruchniak-Gąszczyk, Guliwera 4 · guliwera4.pl</p>
      </div>
      <div className="row cert-akcje">
        <button className="btn" onClick={() => window.print()}>{t('cert.print')}</button>
        <button className="btn ghost" onClick={onClose}>{t('common.back')}</button>
      </div>
    </main>
  )
}
