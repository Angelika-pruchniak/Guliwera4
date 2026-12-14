import { aiUnits } from './ai'
import { units as biznesUnits } from './kurs'
import { erasmusUnits } from './erasmus'
import { isExercise, type Exercise, type Lesson, type Sciezka, type Unit } from './types'
import { przetlumacz, type ContentTr } from './tlumaczenia'
import { en } from './en'
import { lv } from './lv'
import { getLang, onLangChange, type Lang } from '../i18n'

export * from './types'

/** Polska treść (źródło): najpierw ścieżka biznesowa (indeksy bez zmian dla dotychczasowych użytkowników), potem ścieżka AI. */
export const unitsPl: Unit[] = [...biznesUnits.map((u) => ({ ...u, sciezka: 'biznes' as const })), ...aiUnits, ...erasmusUnits]

/** Treść w danym języku: tłumaczenie, rezerwowo EN, potem PL. */
export function unitsIn(lang: Lang): Unit[] {
  if (lang === 'pl') return unitsPl
  if (lang === 'en') return przetlumacz(unitsPl, en)
  return przetlumacz(unitsPl, TRESC[lang], en)
}
const TRESC: Partial<Record<Lang, ContentTr>> = { en, lv }

/**
 * Działy w bieżącym języku. To „żywe” eksporty (let): po zmianie języka przebudowujemy je,
 * a moduły, które je importują, od razu widzą nową treść. Id, kolejność i odpowiedzi się nie zmieniają.
 */
export let units: Unit[] = unitsIn(getLang())
/** Liczba działów ścieżki biznesowej (test poziomujący i przeskoki dotyczą tylko jej). */
export const BIZNES_N = biznesUnits.length
export const sciezkaDzialu = (unitIndex: number): Sciezka => units[unitIndex]?.sciezka ?? 'biznes'
/** Indeksy działów danej ścieżki. */
export const dzialySciezki = (p: Sciezka): number[] => units.map((u, i) => [u, i] as const).filter(([u]) => (u.sciezka ?? 'biznes') === p).map(([, i]) => i)
/** Numer działu w obrębie jego ścieżki (od 0). */
export const pozycjaWSciezce = (unitIndex: number): number => dzialySciezki(sciezkaDzialu(unitIndex)).indexOf(unitIndex)
export const SCIEZKI: { id: Sciezka; nazwa: string; opis: string }[] = [
  { id: 'biznes', nazwa: 'Biznes', opis: 'Finanse, strategia, zespół' },
  { id: 'ai', nazwa: 'AI', opis: 'Prompty, proste aplikacje, agenci' },
  { id: 'erasmus', nazwa: 'Erasmus+ demo', opis: 'Prototyp mikrolekcji' },
]
/** Czy dział jest otwarty (zawsze bezpłatny, bez paywalla). */
export const dzialOtwarty = (unitIndex: number): boolean => !!units[unitIndex]?.otwarte

export type FlatLesson = Lesson & { unitIndex: number; indexInUnit: number; flatIndex: number }

const splaszcz = (us: Unit[]): FlatLesson[] => us.flatMap((u, unitIndex) =>
  u.lessons.map((l, indexInUnit) => ({ ...l, unitIndex, indexInUnit, flatIndex: 0 })),
).map((l, i) => ({ ...l, flatIndex: i }))
const mapaCwiczen = (fl: FlatLesson[]) => {
  const m = new Map<string, Exercise>()
  for (const l of fl) for (const it of l.items) if (isExercise(it)) m.set(it.id, it)
  return m
}

export let flatLessons: FlatLesson[] = splaszcz(units)
export let exerciseById = mapaCwiczen(flatLessons)

onLangChange(() => {
  units = unitsIn(getLang())
  flatLessons = splaszcz(units)
  exerciseById = mapaCwiczen(flatLessons)
})

export const unitExercises = (unitIndex: number): Exercise[] =>
  units[unitIndex].lessons.flatMap((l) => l.items.filter(isExercise))

/** Szybkie pytania (bez przeciągania) do testu poziomującego i sprawdzianów. */
export const quickExercises = (unitIndex: number): Exercise[] =>
  unitExercises(unitIndex).filter((e) => e.kind === 'choice' || e.kind === 'tf' || e.kind === 'fill')

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const pick = <T,>(arr: T[], n: number): T[] => shuffle(arr).slice(0, n)
