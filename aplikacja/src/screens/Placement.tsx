import { useMemo, useRef, useState } from 'react'
import { BIZNES_N, pick, quickExercises, units } from '../content'
import { ExerciseCard } from '../components/ExerciseCard'
import { Progress } from '../components/ui'
import { t } from '../i18n'

const PER_UNIT = 2

/** Adaptacyjny test: 2 pytania na dział. Oba dobrze → kolejny dział, błąd → tu zaczynasz. */
export function Placement({ onDone, onExit, maxUnit = BIZNES_N }: { onDone: (unit: number) => void; onExit: () => void; maxUnit?: number }) {
  // maxUnit: ile działów obejmuje test (bez Pro tylko darmowe – nie pytamy o działy, do których nie ma dostępu).
  const ile = Math.max(1, Math.min(maxUnit, BIZNES_N))
  const [unit, setUnit] = useState(0)
  const [step, setStep] = useState(0)
  const ok = useRef(true)
  const qs = useMemo(() => pick(quickExercises(unit), PER_UNIT), [unit])
  const ex = qs[step]

  const next = () => {
    if (!ok.current) return onDone(unit)
    if (step + 1 < PER_UNIT) return setStep(step + 1)
    if (unit + 1 >= ile) return onDone(ile >= BIZNES_N ? BIZNES_N - 1 : ile)
    setUnit(unit + 1)
    setStep(0)
  }

  return (
    <main className="session">
      <h1 className="sr-only">{units[unit].title}</h1>
      <header className="session-top">
        <button className="icon-btn" aria-label={t('common.close')} onClick={onExit}>✕</button>
        <Progress value={(unit * PER_UNIT + step) / (ile * PER_UNIT)} color="var(--lilac)" />
        <span className="stat small">{t('placement.unit', { i: unit + 1, n: ile })}</span>
      </header>
      <div className="placement-unit">{units[unit].title}</div>
      <div className="session-main" key={`${unit}-${step}`}>
        <ExerciseCard ex={ex} allowSkip onResult={(r) => { ok.current = r }} onContinue={next} />
      </div>
    </main>
  )
}
