import { useEffect, useRef, useState } from 'react'
import { flatLessons, pozycjaWSciezce, SCIEZKI, units } from '../content'
import { InstallCard } from '../components/InstallCard'
import { Wafel } from '../components/Wafel'
import { Progress, Star } from '../components/ui'
import { fx } from '../fx'
import { DARMOWE_DZIALY } from '../konto'
import { chestReady, currentLesson, dayDiff, dayKey, lessonStatus, unitReached, useStore, ustawSciezke } from '../store'

const OFFSETS = [0, 52, 78, 52, 0, -52, -78, -52]

type Props = {
  onLesson: (flatIndex: number) => void
  onSkip: (unitIndex: number) => void
  onChest: (unitIndex: number) => void
  pro?: boolean
}

export function Home({ onLesson, onSkip, onChest, pro = false }: Props) {
  const s = useStore()
  const sciezka = s.sciezka ?? 'biznes'
  const cur = currentLesson(s, sciezka)
  const curRef = useRef<HTMLDivElement>(null)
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

  return (
    <div className="home">
      <InstallCard />
      <div className="goal-card">
        <Wafel mood={goalDone ? 'cheer' : missed ? 'wait' : idle} size={54} />
        <div className="goal-text">
          <b>{goalDone ? 'Cel dnia zrobiony!' : missed ? `Wafel czekał na Ciebie ${gap} dni! Cel dnia: ${todayXp}/${s.dailyGoal} XP` : `Cel dnia: ${todayXp}/${s.dailyGoal} XP`}</b>
          <Progress value={todayXp / s.dailyGoal} color="var(--yellow)" />
        </div>
      </div>

      <div className="sciezki" role="tablist" aria-label="Ścieżka nauki">
        {SCIEZKI.map((p) => (
          <button key={p.id} role="tab" aria-selected={sciezka === p.id} className={`sciezka-btn ${sciezka === p.id ? 'on' : ''}`}
            onClick={() => { fx('tap'); ustawSciezke(p.id) }}>
            <b>{p.id === 'ai' ? '✨ ' : '📊 '}{p.nazwa}</b>
            <span>{p.opis}</span>
          </button>
        ))}
      </div>

      {units.map((u, ui) => {
        if ((u.sciezka ?? 'biznes') !== sciezka) return null
        const poz = pozycjaWSciezce(ui)
        const reached = unitReached(s, ui)
        const lessons = flatLessons.filter((l) => l.unitIndex === ui)
        return (
          <section key={u.id} className="unit">
            <div className={`unit-banner c-${u.color}`}>
              <div>
                <div className="unit-no">{sciezka === 'ai' ? 'AI · ' : ''}Dział {poz + 1}{!pro && poz >= DARMOWE_DZIALY && <span className="unit-pro">PRO</span>}</div>
                <h2>{u.title}</h2>
                <div className="unit-sub">{u.subtitle}</div>
              </div>
              {!reached && sciezka === 'biznes' && (
                <button className="btn small light" onClick={() => { fx('tap'); onSkip(ui) }}>Przeskocz</button>
              )}
            </div>
            <div className="path">
              {lessons.map((l, i) => {
                const st = lessonStatus(s, l.flatIndex)
                const isCur = l.flatIndex === cur
                const times = s.done[l.id] ?? 0
                return (
                  <div key={l.id} className="node-wrap" style={{ transform: `translateX(${OFFSETS[(l.flatIndex) % OFFSETS.length]}px)` }}
                    ref={isCur ? curRef : undefined}>
                    {isCur && <div className="start-bubble">START</div>}
                    <button
                      className={`node ${st} c-${u.color} ${isCur ? 'current' : ''}`}
                      disabled={st === 'locked'}
                      aria-label={`${l.title}${st === 'locked' ? ' (zablokowana)' : ''}`}
                      onClick={() => { fx('tap'); onLesson(l.flatIndex) }}
                    >
                      {st === 'locked' ? '🔒' : st === 'done' ? '✓' : i + 1}
                    </button>
                    <div className="node-title">{l.title}</div>
                    {times > 0 && (
                      <div className="node-stars">
                        {[1, 2, 3].map((n) => <Star key={n} size={14} off={times < n} />)}
                      </div>
                    )}
                    {isCur && (
                      <div className={`node-mascot ${OFFSETS[l.flatIndex % OFFSETS.length] > 0 ? 'left' : ''}`}>
                        <Wafel mood="wave" size={64} />
                      </div>
                    )}
                  </div>
                )
              })}
              <div className="node-wrap" style={{ transform: `translateX(${OFFSETS[(lessons[lessons.length - 1].flatIndex + 1) % OFFSETS.length]}px)` }}>
                <button
                  className={`chest ${chestReady(s, ui) ? 'ready' : s.chests[u.id] ? 'open' : ''}`}
                  disabled={!chestReady(s, ui)}
                  aria-label="Skrzynia z monetami"
                  onClick={() => onChest(ui)}
                >
                  <ChestIcon open={!!s.chests[u.id]} />
                </button>
              </div>
            </div>
          </section>
        )
      })}
      <div className="path-end">
        <Wafel mood="think" size={80} />
        <p>{sciezka === 'ai' ? 'Kolejne lekcje o AI w przygotowaniu. Wafel testuje nowe narzędzia!' : 'Kolejne działy w przygotowaniu. Wafel już je pilnuje!'}</p>
      </div>
    </div>
  )
}

function ChestIcon({ open }: { open: boolean }) {
  return (
    <svg width="54" height="46" viewBox="0 0 54 46" aria-hidden>
      <rect x="4" y="18" width="46" height="26" rx="5" fill="#E8A92E" />
      <rect x="4" y="18" width="46" height="8" fill="#C9861A" />
      {open ? (
        <path d="M4 18 L10 4 H44 L50 18Z" fill="#FFC84A" />
      ) : (
        <path d="M4 20 Q27 2 50 20 Z" fill="#FFC84A" />
      )}
      <rect x="23" y="20" width="8" height="10" rx="2" fill="#1E2A4A" />
    </svg>
  )
}
