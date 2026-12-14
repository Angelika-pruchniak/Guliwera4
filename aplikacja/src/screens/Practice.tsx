import { exerciseById, flatLessons, isExercise, pick, type Exercise } from '../content'
import { Wafel, Speech } from '../components/Wafel'
import { currentLesson, dueReviewIds, useStore } from '../store'
import { t } from '../i18n'

export function practiceItems(s: ReturnType<typeof useStore>) {
  const due = dueReviewIds(s).map((id) => exerciseById.get(id)).filter((e): e is Exercise => !!e)
  if (due.length >= 5) return due.slice(0, 10)
  let learned = flatLessons.filter((l) => s.done[l.id]).flatMap((l) => l.items.filter(isExercise))
  if (learned.length === 0) learned = flatLessons[Math.max(0, currentLesson(s))].items.filter(isExercise)
  const extra = pick(learned.filter((e) => !due.includes(e)), 8 - due.length)
  return [...due, ...extra]
}

export function Practice({ onStart }: { onStart: () => void }) {
  const s = useStore()
  const due = dueReviewIds(s).length
  const anyDone = Object.keys(s.done).length > 0
  return (
    <div className="page">
      <h1 className="page-title">{t('practice.title')}</h1>
      {anyDone ? (
        <>
          <Speech mood="think" text={due > 0 ? t('practice.due', { n: due }) : t('practice.fresh')} />
          <div className="card">
            <h2>{t('practice.howTitle')}</h2>
            <p>{t('practice.how')}</p>
          </div>
          <button className="btn big" onClick={onStart}>{due > 0 ? t('practice.start') : t('practice.random')}</button>
        </>
      ) : (
        <div className="center">
          <Wafel mood="sleep" size={120} />
          <p>{t('practice.empty')}</p>
          <button className="btn big" onClick={onStart}>{t('practice.warmup')}</button>
        </div>
      )}
    </div>
  )
}
