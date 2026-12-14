import { useRef, useState } from 'react'
import { isExercise, type Item, type TeachCard } from '../content'
import { ExerciseCard } from '../components/ExerciseCard'
import { Wafel, Speech } from '../components/Wafel'
import { Progress } from '../components/ui'
import { fx } from '../fx'
import { getLang, t } from '../i18n'

export type SessionMode = 'lesson' | 'review' | 'test'
export type SessionResult = {
  exerciseIds: string[]
  firstTryWrong: string[]
  maxCombo: number
  mistakes: number
  total: number
  seconds: number
  aborted?: boolean
}

type Props = {
  title: string
  items: Item[]
  mode: SessionMode
  maxMistakes?: number
  onExit: () => void
  onDone: (r: SessionResult) => void
}

export function Session({ title, items, mode, maxMistakes = 2, onExit, onDone }: Props) {
  const [queue, setQueue] = useState<Item[]>(items)
  const [pos, setPos] = useState(0)
  const [doneIds, setDoneIds] = useState<string[]>([])
  const [combo, setCombo] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const [confirmExit, setConfirmExit] = useState(false)
  const stats = useRef({ firstTryWrong: new Set<string>(), mistakes: 0, maxCombo: 0, start: Date.now(), lastOk: false })

  const total = new Set(items.map((i) => i.id)).size
  const item = queue[pos]
  const exIds = items.filter(isExercise).map((e) => e.id)

  const finish = (aborted = false) => {
    const st = stats.current
    onDone({
      exerciseIds: exIds,
      firstTryWrong: [...st.firstTryWrong],
      maxCombo: st.maxCombo,
      mistakes: st.mistakes,
      total: exIds.length,
      seconds: Math.round((Date.now() - st.start) / 1000),
      aborted,
    })
  }

  const handleResult = (ok: boolean) => {
    const st = stats.current
    st.lastOk = ok
    if (!ok) {
      st.mistakes++
      if (!doneIds.includes(item.id)) st.firstTryWrong.add(item.id)
      setCombo(0)
      return
    }
    const c = combo + 1
    setCombo(c)
    st.maxCombo = Math.max(st.maxCombo, c)
    if (c === 3 || c === 5 || (c >= 8 && c % 4 === 0)) {
      setTimeout(() => fx('combo'), 380)
      setToast(c >= 8 ? t('session.comboHot', { n: c }) : t('session.combo', { n: c }))
      setTimeout(() => setToast(null), 1600)
    }
  }

  const advance = () => {
    const st = stats.current
    const cur = queue[pos]
    let nextQueue = queue
    let nextDone = doneIds
    if (!isExercise(cur) || st.lastOk) {
      if (!doneIds.includes(cur.id)) nextDone = [...doneIds, cur.id]
    } else if (mode !== 'test') {
      nextQueue = [...queue, cur] // błędne pytanie wraca na koniec
    } else {
      nextDone = [...doneIds, cur.id]
    }
    setDoneIds(nextDone)
    setQueue(nextQueue)
    st.lastOk = false

    if (mode === 'test' && st.mistakes > maxMistakes) return finish()
    if (pos + 1 >= nextQueue.length) return finish()
    setPos(pos + 1)
  }

  const progress = doneIds.length / total
  return (
    <main className="session">
      <h1 className="sr-only">{title}</h1>
      <header className="session-top">
        <button className="icon-btn" aria-label={t('common.close')} onClick={() => setConfirmExit(true)}>✕</button>
        <Progress value={progress} color={combo >= 3 ? 'var(--yellow)' : 'var(--coral)'} />
        {mode === 'lesson' ? (
          <span className="stat small">{Math.min(doneIds.length, total)}/{total}</span>
        ) : mode === 'test' ? (
          <span className="stat small">{t('session.chances', { n: Math.max(0, maxMistakes - stats.current.mistakes + 1) })}</span>
        ) : <span className="stat small">{t('review.title')}</span>}
      </header>
      {combo >= 3 && <div className="combo-chip" aria-hidden>🔥 {combo}</div>}
      {toast && <div className="toast" role="status">{toast}</div>}

      <div className="session-main" key={`${pos}-${item.id}`}>
        {item.kind === 'teach' ? (
          <TeachView card={item} title={title} onNext={advance} />
        ) : (
          <ExerciseCard ex={item} onResult={handleResult} onContinue={advance} />
        )}
      </div>

      {confirmExit && (
        <div className="modal-bg" onKeyDown={(e) => e.key === 'Escape' && setConfirmExit(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="exit-title">
            <Wafel mood="sad" size={90} />
            <h3 id="exit-title">{t('session.exitTitle')}</h3>
            <p>{t('session.exitText')}</p>
            <button className="btn big" autoFocus onClick={() => setConfirmExit(false)}>{t('session.stay')}</button>
            <button className="btn ghost" onClick={onExit}>{t('session.quit')}</button>
          </div>
        </div>
      )}
    </main>
  )
}

function TeachView({ card, title, onNext }: { card: TeachCard; title: string; onNext: () => void }) {
  return (
    <div className="exercise">
      <div className="ex-body">
        <Speech mood="wave" text={t('teach.intro', { title: getLang() === 'pl' ? malaLitera(title) : title })} size={72} />
        <div className="teach">
          <h2>{card.title}</h2>
          {card.body.map((p, i) => <p key={i}>{p}</p>)}
          {card.formula && <pre className="formula">{card.formula}</pre>}
          {card.example && (
            <div className="example"><span className="hand">{t('teach.example')}</span>{card.example}</div>
          )}
        </div>
      </div>
      <div className="footer">
        <button className="btn big" onClick={() => { fx('tap'); onNext() }}>{t('teach.next')}</button>
      </div>
    </div>
  )
}

/** Mała pierwsza litera, ale skróty (AI, EBITDA, ROI) zostają wielkimi literami. */
function malaLitera(t: string) {
  const [pierwsze] = t.split(' ')
  if (pierwsze.length > 1 && pierwsze === pierwsze.toUpperCase()) return t
  return t.charAt(0).toLowerCase() + t.slice(1)
}
