// Arkusz weryfikacji tłumaczeń (CSV, UTF-8 z BOM – otwiera się w Excelu i Arkuszach Google).
// Kolumny: klucz, PL, EN, LV, komentarz, LV – poprawka (do wpisania przez weryfikatora).
// Użycie: npx vite-node scripts/arkusz-tlumaczen.ts  → tlumaczenia/lv-weryfikacja.csv
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { pl as uiPl, type Entry } from '../src/i18n/pl'
import { en as uiEn } from '../src/i18n/en'
import { lv as uiLv } from '../src/i18n/lv'
import { unitsPl } from '../src/content'
import { en } from '../src/content/en'
import { lv } from '../src/content/lv'
import type { ItemTr, UnitTr } from '../src/content/tlumaczenia'
import type { Item } from '../src/content/types'

const out = new URL('../tlumaczenia/', import.meta.url)
mkdirSync(out, { recursive: true })
const uwagiPlik = new URL('uwagi-lv.json', out)
/** Uwagi tłumacza do konkretnych kluczy (np. niepewna forma). */
const uwagi: Record<string, string> = existsSync(uwagiPlik) ? JSON.parse(readFileSync(uwagiPlik, 'utf8')) : {}

type Row = [string, string, string, string, string]
const rows: Row[] = []
const add = (k: string, p = '', e = '', l = '', c = '') => rows.push([k, p, e, l, uwagi[k] ?? c])

// 1. Interfejs
const flat = (x: Entry | undefined): [string, string][] =>
  !x ? [] : typeof x === 'string' ? [['', x]] : Object.entries(x).map(([f, s]) => [`.${f}`, s as string])
for (const k of Object.keys(uiPl) as (keyof typeof uiPl)[]) {
  const P = flat(uiPl[k]), E = flat(uiEn[k]), L = flat(uiLv[k])
  const forms = [...new Set([...P, ...E, ...L].map(([f]) => f))]
  for (const f of forms) {
    const g = (a: [string, string][]) => a.find(([x]) => x === f)?.[1] ?? ''
    const c = f ? `liczba mnoga, forma ${f.slice(1)}${f === '.one' ? ' (lv: 1, 21, 31…)' : f === '.other' ? ' (lv: pozostałe liczby)' : ''}` : ''
    add(`ui.${k}${f}`, g(P), g(E), g(L), c)
  }
}

// 2. Lekcje: tylko działy, które mają wersję LV
const teksty = (it: Item | ItemTr | undefined): [string, string][] => {
  if (!it) return []
  const r: [string, string][] = []
  if (it.kind === 'teach') {
    r.push(['title', it.title]); it.body.forEach((b, i) => r.push([`body.${i + 1}`, b]))
    if (it.formula) r.push(['formula', it.formula]); if (it.example) r.push(['example', it.example])
    return r
  }
  r.push(['q', it.q])
  if (it.kind === 'choice' || it.kind === 'fill') it.options.forEach((o, i) => r.push([`option.${i + 1}${i === 0 ? ' (poprawna)' : ''}`, o]))
  if (it.kind === 'match') it.pairs.forEach(([a, b], i) => { r.push([`pair.${i + 1}.left`, a]); r.push([`pair.${i + 1}.right`, b]) })
  if (it.kind === 'order') it.tokens.forEach((t, i) => r.push([`order.${i + 1}`, t]))
  if (it.kind === 'sort') {
    it.buckets.forEach((b, i) => r.push([`bucket.${i + 1}`, b]))
    it.items.forEach((x, i) => r.push([`item.${i + 1}`, typeof x === 'string' ? x : x[0]]))
  }
  if (it.explain) r.push(['explain', it.explain])
  return r
}
for (const u of unitsPl) {
  const uL: UnitTr | undefined = lv[u.id]
  if (!uL) continue
  const uE = en[u.id]
  add(`${u.id}.title`, u.title, uE?.title, uL.title)
  add(`${u.id}.subtitle`, u.subtitle, uE?.subtitle, uL.subtitle)
  for (const l of u.lessons) {
    add(`${l.id}.title`, l.title, uE?.lessons[l.id]?.title, uL.lessons[l.id]?.title)
    l.items.forEach((it, i) => {
      const P = teksty(it), E = teksty(uE?.lessons[l.id]?.items[i]), L = teksty(uL.lessons[l.id]?.items[i])
      const tf = it.kind === 'tf' ? (it.answer ? 'odpowiedź: PRAWDA / true / patiesi' : 'odpowiedź: FAŁSZ / false / nepatiesi') : ''
      P.forEach(([f, s], j) => add(`${l.id}.${i + 1}.${it.kind}.${f}`, s, E[j]?.[1], L[j]?.[1], f === 'q' ? tf : ''))
    })
  }
}

const esc = (s: string) => `"${(s ?? '').replace(/"/g, '""')}"`
const head = ['klucz / key', 'PL', 'EN', 'LV (melnraksts)', 'komentarz / comment', 'LV – labojums (aizpilda recenzents)']
const csv = '﻿' + [head, ...rows.map((r) => [...r, ''])].map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n'
writeFileSync(new URL('lv-weryfikacja.csv', out), csv)
console.log(`tlumaczenia/lv-weryfikacja.csv: ${rows.length} wierszy`)
