import { useSyncExternalStore } from 'react'
import { pl, type Entry, type Key } from './pl'
import { en } from './en'
import { lv } from './lv'

// Warstwa językowa interfejsu (PL, EN, LV) bez dodatkowych bibliotek.
// Teksty: słowniki w pl.ts (źródło), en.ts, lv.ts. Liczba mnoga: Intl.PluralRules. Daty i liczby: Intl.

export type Lang = 'pl' | 'en' | 'lv'
export type { Key, Entry }

export const LANGS: { id: Lang; name: string; /** Wersja robocza (szkic maszynowy do sprawdzenia). */ draft?: boolean }[] = [
  { id: 'pl', name: 'Polski' },
  { id: 'en', name: 'English' },
  { id: 'lv', name: 'Latviešu', draft: true },
]

/** Kolejność rezerwowa, gdy brakuje tekstu: wybrany język → angielski → polski. */
const DICTS: Record<Lang, Partial<Record<Key, Entry>>> = { pl, en, lv }
const LOCALE: Record<Lang, string> = { pl: 'pl-PL', en: 'en-GB', lv: 'lv-LV' }
const KEY = 'akademia-jezyk'

const isLang = (v: unknown): v is Lang => v === 'pl' || v === 'en' || v === 'lv'

/** Język z przeglądarki (navigator.languages), rezerwowo polski. */
export function detectLang(langs: readonly string[] = typeof navigator === 'undefined' ? [] : navigator.languages ?? [navigator.language]): Lang {
  for (const l of langs) {
    const p = l?.toLowerCase().split('-')[0]
    if (isLang(p)) return p
  }
  return 'pl'
}

function initial(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch { /* brak pamięci */ }
  return detectLang()
}

let lang: Lang = initial()
const listeners = new Set<() => void>()

function applyDocument() {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lang
  document.title = t('app.title')
}

export const getLang = () => lang
export function setLang(l: Lang) {
  if (l === lang) return
  lang = l
  try { localStorage.setItem(KEY, l) } catch { /* ignoruj */ }
  applyDocument()
  listeners.forEach((f) => f())
}
/** Powiadomienie o zmianie języka poza Reactem (np. przebudowa treści lekcji). */
export function onLangChange(f: () => void) { listeners.add(f); return () => { listeners.delete(f) } }
export function useLang(): Lang {
  return useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f) }, () => lang, () => lang)
}
export const isDraft = (l: Lang = lang) => !!LANGS.find((x) => x.id === l)?.draft
export const locale = (l: Lang = lang) => LOCALE[l]

const prCache = new Map<string, Intl.PluralRules>()
const nfCache = new Map<string, Intl.NumberFormat>()
const pr = (l: Lang) => prCache.get(l) ?? prCache.set(l, new Intl.PluralRules(LOCALE[l])).get(l)!
const nfmt = (l: Lang) => nfCache.get(l) ?? nfCache.set(l, new Intl.NumberFormat(LOCALE[l])).get(l)!

export type Vars = Record<string, string | number>

/** Wybiera tekst ze słownika (z rezerwą EN → PL), odmienia przez liczbę `n` i wstawia {zmienne}. */
export function tIn(l: Lang, key: Key, vars: Vars = {}): string {
  const e = DICTS[l][key] ?? en[key] ?? pl[key]
  const src = typeof e === 'string' ? e : (e[pr(l).select(Number(vars.n ?? 0))] ?? e.other)
  return src.replace(/\{(\w+)\}/g, (m, k: string) => {
    const v = vars[k]
    if (v === undefined) return m
    return typeof v === 'number' ? nfmt(l).format(v) : v
  })
}
export const t = (key: Key, vars?: Vars) => tIn(lang, key, vars)

/** Liczba w formacie języka (np. 1 000 / 1,000, 0,75 / 0.75). */
export const fmtNum = (n: number, opts?: Intl.NumberFormatOptions) => new Intl.NumberFormat(LOCALE[lang], opts).format(n)
/** Kwota w złotych w formacie języka. */
export const fmtPln = (n: number) => fmtNum(n, { style: 'currency', currency: 'PLN', maximumFractionDigits: 0 })
/** Data (Date albo 'RRRR-MM-DD') w formacie języka. */
export function fmtDate(d: Date | string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  const date = typeof d === 'string' ? (/^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T12:00:00`) : new Date(d)) : d
  if (isNaN(date.getTime())) return String(d)
  return new Intl.DateTimeFormat(LOCALE[lang], opts).format(date)
}
/** Losowy tekst z listy rozdzielonej znakiem „|” (pochwały, otuchy Wafla). */
export const tPick = (key: Key) => {
  const list = t(key).split('|')
  return list[Math.floor(Math.random() * list.length)]
}

// Atrybut lang i tytuł dokumentu ustawiamy od razu (czytniki ekranu, wyszukiwarki).
applyDocument()
