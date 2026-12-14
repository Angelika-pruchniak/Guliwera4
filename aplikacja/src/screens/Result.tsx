import { useEffect, useState } from 'react'
import { Wafel } from '../components/Wafel'
import { Coin, Confetti, Paw, Star } from '../components/ui'
import { fx } from '../fx'
import { badgeDesc, badgeName, levelName, type Rewards } from '../store'
import { fmtNum, t } from '../i18n'

type Panel = 'main' | 'streak' | 'level' | 'badges'

export function Result({ rewards, accuracy, seconds, title, heading, onContinue }: {
  rewards: Rewards
  heading?: string
  accuracy: number | null
  seconds: number | null
  title: string
  onContinue: () => void
}) {
  const panels: Panel[] = ['main']
  if (rewards.streakUp) panels.push('streak')
  if (rewards.levelUp) panels.push('level')
  if (rewards.badges.length) panels.push('badges')
  const [i, setI] = useState(0)
  const p = panels[i]

  useEffect(() => {
    fx(p === 'main' ? 'win' : p === 'streak' ? 'streak' : p === 'level' ? 'level' : 'coin')
  }, [p])

  const next = () => (i + 1 < panels.length ? setI(i + 1) : onContinue())

  return (
    <main className="result">
      <Confetti key={p} />
      {p === 'main' && (
        <>
          <Wafel mood="cheer" size={150} className="jump" />
          <h1>{heading ?? (accuracy === 1 ? t('result.perfect') : t('result.passed'))}</h1>
          <p className="lead">{title}</p>
          <div className="tiles">
            <div className="tile t-yellow"><span>XP</span><b>+{rewards.xp}</b></div>
            {accuracy !== null && <div className="tile t-green"><span>{t('result.accuracy')}</span><b>{fmtNum(accuracy, { style: 'percent' })}</b></div>}
            {seconds !== null && <div className="tile t-lilac"><span>{t('result.time')}</span><b>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</b></div>}
            {rewards.coins > 0 && <div className="tile t-peach"><span>{t('result.coins')}</span><b><Coin size={18} /> +{rewards.coins}</b></div>}
          </div>
          {rewards.goalReached && <div className="pill">{t('result.goal')}</div>}
        </>
      )}
      {p === 'streak' && (
        <>
          <div className="big-flame"><Wafel mood="cheer" size={140} className="jump" /></div>
          <h1 className="streak-num">{rewards.streak}</h1>
          <p className="lead">{rewards.streak === 1 ? t('result.firstDay') : t('result.streakDays', { n: rewards.streak })}</p>
          <div className="week" aria-hidden>
            {Array.from({ length: 7 }, (_, d) => (
              <span key={d} className={d < Math.min(rewards.streak, 7) ? 'on' : ''}><Paw size={22} off={d >= Math.min(rewards.streak, 7)} /></span>
            ))}
          </div>
        </>
      )}
      {p === 'level' && (
        <>
          <Wafel mood="cheer" size={130} className="jump" />
          <div className="level-badge"><Star size={28} /> {t('result.newLevel')}</div>
          <h1>{rewards.levelUp && levelName(rewards.levelUp)}</h1>
          <p className="lead">{t('result.levelText')}</p>
        </>
      )}
      {p === 'badges' && (
        <>
          <h1>{t('result.newBadge')}</h1>
          <div className="badge-list">
            {rewards.badges.map((id) => {
              return (
                <div key={id} className="badge on big"><div className="badge-ico"><Star size={34} /></div><b>{badgeName(id)}</b><span>{badgeDesc(id)}</span></div>
              )
            })}
          </div>
        </>
      )}
      <button className="btn big result-btn" onClick={() => { fx('tap'); next() }}>{t('common.next')}</button>
    </main>
  )
}
