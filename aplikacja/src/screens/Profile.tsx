import { useState } from 'react'
import { Wafel } from '../components/Wafel'
import { RabatCard } from '../components/RabatCard'
import { ProCard } from '../components/ProCard'
import { konto } from '../konto'
import { Coin, Paw, Progress, Snow, Star } from '../components/ui'
import { fx } from '../fx'
import { LangSwitch } from '../components/LangSwitch'
import { fmtDate, fmtNum, t } from '../i18n'
import { FINANSOWANIE_UE } from '../config'
import {
  BADGES, badgeDesc, badgeName, buyFreeze, levelName, dayKey, levelOf, PRICE_FREEZE,
  resetAll, update, useStore, visibleStreak,
} from '../store'

export function Profile({ onCert }: { onCert: () => void }) {
  const s = useStore()
  const lvl = levelOf(s.xp)
  const [confirm, setConfirm] = useState(false)
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { label: fmtDate(d, { weekday: 'short' }), xp: s.xpByDay[dayKey(d)] ?? 0 }
  })
  const maxXp = Math.max(s.dailyGoal, ...week.map((w) => w.xp))

  return (
    <div className="page">
      <div className="profile-head">
        <Wafel mood="happy" size={86} />
        <div>
          <h1>{s.name || konto?.imie || t('profile.defaultName')}</h1>
          <div className="lvl-name">{t('profile.level', { i: lvl.index, name: levelName(lvl.index) })}</div>
          <Progress value={lvl.progress} color="var(--lilac)" />
          <div className="muted small">{lvl.next ? t('profile.toNext', { xp: s.xp, next: lvl.next }) : t('profile.maxLevel', { xp: s.xp })}</div>
        </div>
      </div>

      <div className="tiles">
        <div className="tile t-peach"><span>{t('profile.streak')}</span><b><Paw size={18} /> {visibleStreak(s)}</b></div>
        <div className="tile t-yellow"><span>{t('profile.totalXp')}</span><b>{fmtNum(s.xp)}</b></div>
        <div className="tile t-lilac"><span>{t('profile.longest')}</span><b>{s.longestStreak}</b></div>
        <div className="tile t-pink"><span>{t('profile.lessons')}</span><b>{Object.keys(s.done).length}</b></div>
      </div>

      <ProCard onCert={onCert} />

      <RabatCard />

      <div className="card">
        <h3>{t('profile.week')}</h3>
        <div className="bars" role="img" aria-label={week.map((w) => `${w.label}: ${w.xp} XP`).join(', ')}>
          {week.map((w, i) => (
            <div key={i} className="bar-col">
              <div className="bar-val">{w.xp || ''}</div>
              <div className="bar" style={{ height: `${(w.xp / maxXp) * 90 + 4}px`, background: w.xp >= s.dailyGoal ? 'var(--coral)' : 'var(--peach)' }} />
              <div className="bar-label">{w.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{t('shop.title')} <span className="coins"><Coin size={18} /> {s.coins}</span></h3>
        <div className="shop-row">
          <Snow size={30} />
          <div><b>{t('shop.freeze')}</b><div className="muted small">{t('shop.freezeDesc', { n: s.freezes })}</div></div>
          <button className="btn small" disabled={s.coins < PRICE_FREEZE || s.freezes >= 2}
            onClick={() => buyFreeze() && fx('coin')} aria-label={`${t('shop.freeze')}: ${PRICE_FREEZE} ${t('top.coins')}`}><Coin size={14} /> {PRICE_FREEZE}</button>
        </div>
      </div>

      <div className="card">
        <h3>{t('profile.badges')}</h3>
        <div className="badge-grid">
          {BADGES.map((b) => {
            const on = s.badges.includes(b.id)
            return (
              <div key={b.id} className={`badge ${on ? 'on' : ''}`}>
                <div className="badge-ico"><Star size={26} off={!on} /></div>
                <b>{badgeName(b.id)}</b><span>{badgeDesc(b.id)}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card">
        <h3>{t('settings.title')}</h3>
        <div className="toggle"><span>{t('lang.label')}</span></div>
        <LangSwitch compact />
        <label className="toggle">
          <span>{t('settings.sound')}</span>
          <input type="checkbox" checked={s.settings.sound} onChange={(e) => { update((x) => { x.settings.sound = e.target.checked }); fx('pop') }} />
        </label>
        <label className="toggle">
          <span>{t('settings.vibrate')} <span className="muted small">{t('settings.android')}</span></span>
          <input type="checkbox" checked={s.settings.vibrate} onChange={(e) => { update((x) => { x.settings.vibrate = e.target.checked }); fx('pop') }} />
        </label>
        <label className="toggle">
          <span>{t('settings.goal')}</span>
          <select value={s.dailyGoal} onChange={(e) => update((x) => { x.dailyGoal = Number(e.target.value) })}>
            {[10, 20, 30, 50].map((g) => <option key={g} value={g}>{g} XP</option>)}
          </select>
        </label>
        {confirm ? (
          <div className="row">
            <button className="btn red small" onClick={() => { resetAll(); setConfirm(false) }}>{t('settings.resetYes')}</button>
            <button className="btn ghost small" onClick={() => setConfirm(false)}>{t('common.cancel')}</button>
          </div>
        ) : (
          <button className="btn ghost small" onClick={() => setConfirm(true)}>{t('settings.reset')}</button>
        )}
        {konto && <a className="btn ghost small" href={konto.wyloguj}>{t('settings.logout')}</a>}
      </div>

      <div className="card about">
        <h3>{t('about.title')}</h3>
        <p>{t('about.p1')}</p>
        <p className="muted small">{t('about.p2')}</p>
        {FINANSOWANIE_UE && (
          <div className="eu-info">
            <b>{t('eu.cofunded')}</b>
            <p className="muted small">{t('eu.disclaimer')}</p>
          </div>
        )}
        <p className="muted small">guliwera4.pl</p>
      </div>
    </div>
  )
}
