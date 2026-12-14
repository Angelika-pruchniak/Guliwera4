import { useState } from 'react'
import { Wafel, Speech } from '../components/Wafel'
import { fx } from '../fx'
import { update } from '../store'
import { LangSwitch } from '../components/LangSwitch'
import { t, useLang } from '../i18n'

const GOALS = [
  { xp: 10, label: 'goal.10', min: 5 },
  { xp: 20, label: 'goal.20', min: 10 },
  { xp: 30, label: 'goal.30', min: 15 },
  { xp: 50, label: 'goal.50', min: 25 },
] as const

export function Onboarding({ onFinish }: { onFinish: (mode: 'zero' | 'test') => void }) {
  useLang()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState(20)

  const next = () => { fx('tap'); setStep(step + 1) }
  const end = (mode: 'zero' | 'test') => {
    fx('win')
    update((s) => { s.name = name.trim(); s.dailyGoal = goal; s.onboarded = true })
    onFinish(mode)
  }

  return (
    <main className="onboarding">
      {step > 0 && <h1 className="sr-only">{t('app.title')}</h1>}
      {step === 0 && (
        <div className="ob-step center">
          <Wafel mood="wave" size={170} className="bounce" />
          <h1>{t('app.title')}</h1>
          <p className="lead">{t('ob.lead')}</p>
          <button className="btn big" onClick={next}>{t('ob.start')}</button>
          <LangSwitch />
        </div>
      )}
      {step === 1 && (
        <div className="ob-step">
          <Speech mood="happy" text={t('ob.hello')} />
          <input className="input" placeholder={t('ob.namePh')} aria-label={t('ob.namePh')} value={name} autoFocus maxLength={30}
            onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && name.trim() && next()} />
          <button className="btn big" disabled={!name.trim()} onClick={next}>{t('common.next')}</button>
        </div>
      )}
      {step === 2 && (
        <div className="ob-step">
          <Speech mood="think" text={t('ob.goalQ', { name: name.trim() })} />
          <div className="goal-list">
            {GOALS.map((g) => (
              <button key={g.xp} className={`opt goal-opt ${goal === g.xp ? 'sel' : ''}`} aria-pressed={goal === g.xp} onClick={() => { fx('tap'); setGoal(g.xp) }}>
                <b>{t(g.label)}</b><span>{t('goal.time', { n: g.min })} · {g.xp} XP</span>
              </button>
            ))}
          </div>
          <button className="btn big" onClick={next}>{t('common.next')}</button>
        </div>
      )}
      {step === 3 && (
        <div className="ob-step">
          <Speech mood="happy" text={t('ob.lastQ')} />
          <button className="opt level-opt" onClick={() => end('zero')}>
            <b>{t('ob.zero')}</b>
            <span>{t('ob.zeroSub')}</span>
          </button>
          <button className="opt level-opt" onClick={() => end('test')}>
            <b>{t('ob.test')}</b>
            <span>{t('ob.testSub')}</span>
          </button>
        </div>
      )}
      <div className="dots" aria-hidden>{[0, 1, 2, 3].map((i) => <span key={i} className={i === step ? 'on' : ''} />)}</div>
    </main>
  )
}
