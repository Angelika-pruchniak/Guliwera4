import { useEffect, useRef, useState } from 'react'
import { flatLessons, isExercise, pozycjaWSciezce, SCIEZKI, units } from '../content'
import { InstallCard } from '../components/InstallCard'
import { Wafel } from '../components/Wafel'
import { Parcel, Paw, Progress } from '../components/ui'
import { fx } from '../fx'
import { t } from '../i18n'
import { DARMOWE_DZIALY } from '../konto'
import { chestReady, currentLesson, dayDiff, dayKey, lessonStatus, unitReached, useStore, ustawSciezke } from '../store'

type Props = {
  onLesson: (flatIndex: number) => void
  onSkip: (unitIndex: number) => void
  onChest: (unitIndex: number) => void
  pro?: boolean
}

/**
 * Trasa Wafla: każdy dział to etap spaceru, każda lekcja to przystanek (karta) na prostej trasie
 * ze śladami łap. Zaliczone lekcje dostają pieczątkę, na końcu etapu czeka paczka od Wafla.
 */
export function Home({ onLesson, onSkip, onChest, pro = false }: Props) {
  const s = useStore()
  const sciezka = s.sciezka ?? 'biznes'
  const cur = currentLesson(s, sciezka)
  const curRef = useRef<HTMLLIElement>(null)
  const todayXp = s.xpByDay[dayKey()] ?? 0
  const goalDone = todayXp >= s.dailyGoal
  // Dni bez nauki: od 2 dni przerwy Wafel leży i czeka na użytkownika.
  const gap = s.lastDay ? dayDiff(s.lastDay, dayKey()) : 0
  const missed = !goalDone && gap >= 2
  // Bezczynność na ekranie: po 45 s Wafel czeka, po 2 min drzemie; dotyk lub przewinięcie go budzi.
  const [idle, setIdle] = useState<'happy' | 'wait' | 'sleep'>('happy')
  useEffect(() => {
    let t1 = 0, t2 = 0
    const arm = () => {
      clearTimeout(t1); clearTimeout(t2); setIdle('happy')
      t1 = window.setTimeout(() => setIdle('wait'), 45_000)
      t2 = window.setTimeout(() => setIdle('sleep'), 120_000)
    }
    arm()
    const ev = ['pointerdown', 'scroll', 'keydown'] as const
    ev.forEach((e) => window.addEventListener(e, arm, { passive: true }))
    return () => { clearTimeout(t1); clearTimeout(t2); ev.forEach((e) => window.removeEventListener(e, arm)) }
  }, [])

  useEffect(() => {
    curRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [sciezka])

  const lekcjeSciezki = flatLessons.filter((l) => (units[l.unitIndex].sciezka ?? 'biznes') === sciezka)
  const doneCount = lekcjeSciezki.filter((l) => s.done[l.id]).length

  return (
    <div className="home">
      <h1 className="sr-only">{t('app.title')}: {t(`path.${sciezka}.name`)}</h1>
      <InstallCard />
      <div className="goal-card">
        <Wafel mood={goalDone ? 'cheer' : missed ? 'wait' : idle} size={58} />
        <div className="goal-text">
          <span className="hand">{goalDone ? t('home.goalDone') : missed ? t('home.waited', { n: gap }) : t('home.walk')}</span>
          <b>{todayXp}/{s.dailyGoal} XP · {t('home.lessonsCount', { done: doneCount, all: lekcjeSciezki.length })}</b>
          <Progress value={todayXp / s.dailyGoal} color="var(--coral)" />
        </div>
      </div>

      <div className="sciezki" role="tablist" aria-label={t('home.pathsLabel')}>
        {SCIEZKI.map((p) => (
          <button key={p.id} role="tab" aria-selected={sciezka === p.id} className={`sciezka-btn ${sciezka === p.id ? 'on' : ''}`}
            onClick={() => { fx('tap'); ustawSciezke(p.id) }}>
            <b><span aria-hidden>{p.id === 'ai' ? '✨ ' : p.id === 'erasmus' ? '🧪 ' : '📊 '}</span>{t(`path.${p.id}.name`)}</b>
            <span>{t(`path.${p.id}.desc`)}</span>
          </button>
        ))}
      </div>

      {units.map((u, ui) => {
        if ((u.sciezka ?? 'biznes') !== sciezka) return null
        const poz = pozycjaWSciezce(ui)
        const reached = unitReached(s, ui)
        const lessons = flatLessons.filter((l) => l.unitIndex === ui)
        const ukonczone = lessons.filter((l) => s.done[l.id]).length
        const paczka = chestReady(s, ui)
        const otwarta = !!s.chests[u.id]
        return (
          <section key={u.id} className={`etap c-${u.color}`}>
            <header className="etap-head">
              <div className="etap-nr">
                <span>{sciezka === 'ai' ? t('home.stageAi') : sciezka === 'erasmus' ? t('home.stageDemo') : t('home.stage')}</span>
                <b>{poz + 1}</b>
              </div>
              <div className="etap-txt">
                <h2>{u.title}{!pro && !u.otwarte && poz >= DARMOWE_DZIALY && <span className="unit-pro">PRO</span>}{u.otwarte && <span className="unit-open">{t('demo.free')}</span>}</h2>
                <div className="etap-sub">{u.subtitle}</div>
                {u.otwarte && <div className="demo-note">{t('demo.note')}</div>}
                <div className="etap-licznik">{t('home.stops', { done: ukonczone, all: lessons.length })}</div>
              </div>
              {!reached && sciezka === 'biznes' && (
                <button className="btn small light" onClick={() => { fx('tap'); onSkip(ui) }}>{t('home.skip')}</button>
              )}
            </header>

            <ol className="trasa">
              {lessons.map((l, i) => {
                const st = lessonStatus(s, l.flatIndex)
                const isCur = l.flatIndex === cur
                const times = s.done[l.id] ?? 0
                const zadan = l.items.filter(isExercise).length
                return (
                  <li key={l.id} ref={isCur ? curRef : undefined}
                    className={`przystanek ${st} ${isCur ? 'teraz' : ''}`}>
                    <div className="slad" aria-hidden>
                      {isCur ? <Wafel mood="wave" size={46} /> : st === 'done' ? <span className="slad-ok">✓</span> : st === 'locked' ? <span className="slad-lock" /> : <Paw size={20} />}
                    </div>
                    <button className="karta" disabled={st === 'locked'}
                      aria-label={t(st === 'locked' ? 'home.lessonAriaLocked' : 'home.lessonAria', { i: i + 1, title: l.title })}
                      onClick={() => { fx('tap'); onLesson(l.flatIndex) }}>
                      <span className="karta-nr">{t('home.lessonNr', { i: i + 1 })}</span>
                      <span className="karta-tytul">{l.title}</span>
                      <span className="karta-meta">{st === 'locked' ? t('home.lockedMeta') : t('home.meta', { n: zadan, min: Math.max(3, Math.round(zadan * 0.7)) })}</span>
                      {isCur && <span className="karta-cta">{times > 0 ? t('home.repeat') : t('home.go')} <span aria-hidden>→</span></span>}
                      {st === 'done' && !isCur && (
                        <span className="pieczatka" aria-label={t('home.doneAria', { n: times })}>
                          {t('home.stamp')}{times > 1 ? ` ×${times}` : ''}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
              <li className={`przystanek paczka ${paczka ? 'gotowa' : otwarta ? 'otwarta' : ''}`}>
                <div className="slad" aria-hidden><Parcel size={34} open={otwarta} /></div>
                <button className="karta" disabled={!paczka} onClick={() => onChest(ui)}>
                  <span className="karta-nr">{t('home.chestNr')}</span>
                  <span className="karta-tytul">{t('home.chestTitle')}</span>
                  <span className="karta-meta">{otwarta ? t('home.chestOpen') : paczka ? t('home.chestReady') : t('home.chestLocked')}</span>
                </button>
              </li>
            </ol>
          </section>
        )
      })}
      <div className="path-end">
        <Wafel mood="think" size={80} />
        <p>{sciezka === 'ai' ? t('home.endAi') : sciezka === 'erasmus' ? t('home.endDemo') : t('home.endBiznes')}</p>
      </div>
    </div>
  )
}
