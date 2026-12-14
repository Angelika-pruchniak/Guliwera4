// Eksport lekcji OTWARTYCH (Unit.otwarte) do edytowalnych plików z licencją CC BY-NC-SA 4.0:
//  - Markdown (.md) – do edycji i publikacji (strona projektu, Platforma Rezultatów Erasmus+),
//  - HTML (.html) – karta pracy do druku dla nauczyciela, z kluczem odpowiedzi na osobnej stronie.
// Płatnych lekcji (kurs.ts, ai.ts) skrypt NIE eksportuje – to wkład własny, nie rezultat projektu.
//
// Użycie:  npm run eksport                 → eksport/<język>/<id działu>.md i .html
//          FINANSOWANIE_UE=1 npm run eksport → z informacją o współfinansowaniu UE (dopiero po przyznaniu grantu)
import { mkdirSync, writeFileSync } from 'node:fs'
import { unitsIn } from '../src/content'
import { isExercise, type Exercise, type Item, type Unit } from '../src/content/types'
import { tIn, type Lang } from '../src/i18n'
import { FINANSOWANIE_UE } from '../src/config'

const ROK = 2026
const AUTOR = 'Guliwera 4 (Angelika Pruchniak-Gąszczyk), guliwera4.pl'
const LICENCJA_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'

const L: Record<Lang, Record<string, string>> = {
  pl: {
    lekcja: 'Lekcja', sciaga: 'Ściąga', wzor: 'Wzór', przyklad: 'Przykład z życia', cwiczenia: 'Ćwiczenia', klucz: 'Klucz odpowiedzi (dla nauczyciela)',
    prawda: 'Prawda', falsz: 'Fałsz', szuflady: 'Kategorie', imie: 'Imię i nazwisko', data: 'Data',
    licencja: 'Ten materiał jest udostępniony na licencji Creative Commons Uznanie autorstwa – Użycie niekomercyjne – Na tych samych warunkach 4.0 Międzynarodowe (CC BY-NC-SA 4.0). Możesz go kopiować, zmieniać i udostępniać w celach niekomercyjnych, podając autora i udostępniając zmiany na tej samej licencji.',
    autor: 'Autor', tlumaczenie: '', czas: 'Czas: ok. 5 minut na lekcję.',
    zrodlo: 'Wersja interaktywna: Akademia Guliwera (guliwera4.pl).',
    order: 'Wpisz numery w poprawnej kolejności:', match: 'Połącz numer z literą:', sort: 'Przy każdej pozycji wpisz kategorię:',
  },
  en: {
    lekcja: 'Lesson', sciaga: 'Cheat sheet', wzor: 'Formula', przyklad: 'Real-life example', cwiczenia: 'Exercises', klucz: 'Answer key (for the teacher)',
    prawda: 'True', falsz: 'False', szuflady: 'Categories', imie: 'Name', data: 'Date',
    licencja: 'This material is licensed under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence (CC BY-NC-SA 4.0). You may copy, adapt and share it for non-commercial purposes, as long as you credit the author and share your adaptations under the same licence.',
    autor: 'Author', tlumaczenie: 'Translated from Polish by Guliwera 4.', czas: 'Time: about 5 minutes per lesson.',
    zrodlo: 'Interactive version: Guliwera Academy (guliwera4.pl).',
    order: 'Write the numbers in the correct order:', match: 'Match each number with a letter:', sort: 'Write the category next to each item:',
  },
  lv: {
    lekcja: 'Nodarbība', sciaga: 'Špikeris', wzor: 'Formula', przyklad: 'Piemērs no dzīves', cwiczenia: 'Uzdevumi', klucz: 'Atbilžu atslēga (skolotājam)',
    prawda: 'Patiess', falsz: 'Nepatiess', szuflady: 'Kategorijas', imie: 'Vārds, uzvārds', data: 'Datums',
    licencja: 'Licence: Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0). Materiālu drīkst kopēt, pielāgot un izplatīt nekomerciāliem mērķiem, norādot autoru un izplatot pielāgojumus ar to pašu licenci.',
    autor: 'Autors', tlumaczenie: 'MELNRAKSTS: tulkojums no poļu valodas, vēl jāpārbauda dzimtās valodas runātājam.', czas: 'Laiks: apmēram 5 minūtes vienai nodarbībai.',
    zrodlo: 'Interaktīvā versija: Akademia Guliwera (guliwera4.pl).',
    order: 'Ieraksti numurus pareizā secībā:', match: 'Savieno numuru ar burtu:', sort: 'Pie katra punkta ieraksti kategoriju:',
  },
}

// Powtarzalne tasowanie (to samo przy każdym eksporcie), żeby poprawna odpowiedź nie była zawsze pierwsza.
function seeded(id: string) {
  let h = 2166136261
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296
}
function tasuj<T>(arr: T[], id: string): T[] {
  const r = seeded(id), a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  // nigdy w kolejności źródłowej (dla order/choice byłoby to podpowiedzią)
  if (a.length > 1 && a.every((x, i) => x === arr[i])) a.push(a.shift()!)
  return a
}
const LIT = 'ABCDEFGHIJ'

type Blok = { pytanie: string; etykieta: string; linie: string[]; odpowiedz: string; wyjasnienie?: string }

function cwiczenie(e: Exercise, lang: Lang): Blok {
  const T = L[lang]
  const etykieta = tIn(lang, `ex.${e.kind}` as never)
  switch (e.kind) {
    case 'choice':
    case 'fill': {
      const opts = tasuj(e.options, e.id)
      return { pytanie: e.q, etykieta, linie: opts.map((o, i) => `${LIT[i]}) ${o}`), odpowiedz: `${LIT[opts.indexOf(e.options[0])]}) ${e.options[0]}`, wyjasnienie: e.explain }
    }
    case 'tf':
      return { pytanie: e.q, etykieta, linie: [`☐ ${T.prawda}    ☐ ${T.falsz}`], odpowiedz: e.answer ? T.prawda : T.falsz, wyjasnienie: e.explain }
    case 'order': {
      const t = tasuj(e.tokens.map((x, i) => [x, i] as const), e.id)
      return { pytanie: e.q, etykieta, linie: [...t.map(([x], i) => `${i + 1}. ${x}`), `${T.order} ___ ___ ___ ___${e.tokens.length > 4 ? ' ___'.repeat(e.tokens.length - 4) : ''}`],
        odpowiedz: e.tokens.map((x) => t.findIndex(([y]) => y === x) + 1).join(' → '), wyjasnienie: e.explain }
    }
    case 'match': {
      const prawe = tasuj(e.pairs.map((p) => p[1]), e.id)
      return { pytanie: e.q, etykieta, linie: [...e.pairs.map((p, i) => `${i + 1}. ${p[0]}`), ...prawe.map((p, i) => `${LIT[i]}) ${p}`), T.match],
        odpowiedz: e.pairs.map((p, i) => `${i + 1}–${LIT[prawe.indexOf(p[1])]}`).join(', '), wyjasnienie: e.explain }
    }
    case 'sort': {
      const it = tasuj(e.items, e.id)
      return { pytanie: e.q, etykieta, linie: [`${T.szuflady}: ${e.buckets.join(' / ')}`, T.sort, ...it.map(([x], i) => `${i + 1}. ${x} → ________`)],
        odpowiedz: it.map(([x, b], i) => `${i + 1}. ${e.buckets[b]}`).join('; '), wyjasnienie: e.explain }
    }
  }
}

function stopka(lang: Lang): string[] {
  const T = L[lang]
  const r = [`${T.autor}: ${AUTOR}, ${ROK}.`, T.tlumaczenie, T.licencja, LICENCJA_URL, T.zrodlo].filter(Boolean)
  if (FINANSOWANIE_UE) r.push(tIn(lang, 'eu.cofunded'), tIn(lang, 'eu.disclaimer'))
  return r
}

// ───── Markdown ─────
function md(u: Unit, lang: Lang): string {
  const T = L[lang]
  const o: string[] = [`# ${u.title}`, '', `*${u.subtitle}*`, '', T.czas, '', ...stopka(lang).map((s) => `> ${s}  `), '']
  const klucz: string[] = []
  u.lessons.forEach((l, li) => {
    o.push(`## ${T.lekcja} ${li + 1}: ${l.title}`, '')
    klucz.push(`### ${T.lekcja} ${li + 1}: ${l.title}`, '')
    let n = 0
    for (const it of l.items as Item[]) {
      if (!isExercise(it)) {
        o.push(`### ${T.sciaga}: ${it.title}`, '', ...it.body.flatMap((p) => [p, '']))
        if (it.formula) o.push(`**${T.wzor}:**`, '', '```', it.formula, '```', '')
        if (it.example) o.push(`**${T.przyklad}:** ${it.example}`, '')
        o.push(`### ${T.cwiczenia}`, '')
        continue
      }
      const b = cwiczenie(it, lang)
      n++
      o.push(`**${n}. ${b.etykieta}** ${b.pytanie}`, '', ...b.linie.map((x) => `${x}  `), '')
      klucz.push(`${n}. **${b.odpowiedz}**${b.wyjasnienie ? ` – ${b.wyjasnienie}` : ''}`)
    }
    klucz.push('')
  })
  o.push('---', '', `## ${T.klucz}`, '', ...klucz)
  return o.join('\n')
}

// ───── HTML (do druku) ─────
const h = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function html(u: Unit, lang: Lang): string {
  const T = L[lang]
  const czesci: string[] = []
  const klucz: string[] = []
  u.lessons.forEach((l, li) => {
    const s: string[] = [`<section class="lekcja"><h2>${T.lekcja} ${li + 1}: ${h(l.title)}</h2>`]
    const k: string[] = []
    let n = 0
    for (const it of l.items as Item[]) {
      if (!isExercise(it)) {
        s.push(`<div class="sciaga"><h3>${T.sciaga}: ${h(it.title)}</h3>${it.body.map((p) => `<p>${h(p)}</p>`).join('')}`)
        if (it.formula) s.push(`<pre class="wzor">${h(it.formula)}</pre>`)
        if (it.example) s.push(`<p class="przyklad"><b>${T.przyklad}:</b> ${h(it.example)}</p>`)
        s.push(`</div><h3>${T.cwiczenia}</h3><ol class="cw">`)
        continue
      }
      const b = cwiczenie(it, lang)
      n++
      s.push(`<li><span class="et">${h(b.etykieta)}</span> ${h(b.pytanie)}<ul>${b.linie.map((x) => `<li>${h(x)}</li>`).join('')}</ul></li>`)
      k.push(`<li><b>${h(b.odpowiedz)}</b>${b.wyjasnienie ? ` – ${h(b.wyjasnienie)}` : ''}</li>`)
    }
    s.push('</ol></section>')
    czesci.push(s.join(''))
    klucz.push(`<h3>${T.lekcja} ${li + 1}: ${h(l.title)}</h3><ol>${k.join('')}</ol>`)
  })
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(u.title)}</title>
<meta name="license" content="CC BY-NC-SA 4.0"><link rel="license" href="${LICENCJA_URL}">
<style>
  :root { --ink: #3A2340; --coral: #FF6B3D; --cream: #FFF6EE; }
  body { font-family: 'DM Sans', system-ui, sans-serif; color: var(--ink); max-width: 760px; margin: 24px auto; padding: 0 16px; line-height: 1.5; }
  h1, h2, h3 { line-height: 1.2; } h1 { margin-bottom: 0; } h2 { border-bottom: 3px solid var(--coral); padding-bottom: 4px; margin-top: 32px; }
  .pod { margin-top: 4px; font-style: italic; } .uczen { display: flex; gap: 24px; margin: 16px 0; } .uczen span { flex: 1; border-bottom: 1px solid var(--ink); padding-bottom: 2px; }
  .sciaga { background: var(--cream); border: 1px solid #EADCD2; border-radius: 12px; padding: 8px 16px; } .wzor { background: #fff; padding: 8px; border-radius: 8px; white-space: pre-wrap; }
  .cw > li { margin: 12px 0; } .cw ul { list-style: none; padding-left: 8px; } .et { font-size: 12px; text-transform: uppercase; letter-spacing: .04em; font-weight: 700; display: block; }
  .stopka { font-size: 12px; border-top: 1px solid #EADCD2; margin-top: 32px; padding-top: 8px; } .klucz { break-before: page; }
  @media print { body { margin: 0 auto; } h2, h3 { break-after: avoid; } .cw > li, .sciaga { break-inside: avoid; } a { color: inherit; } }
</style></head><body>
<h1>${h(u.title)}</h1><p class="pod">${h(u.subtitle)}</p><p>${T.czas}</p>
<div class="uczen"><span>${T.imie}:</span><span>${T.data}:</span></div>
${czesci.join('\n')}
<div class="stopka">${stopka(lang).map((s) => (s.startsWith('http') ? `<p><a href="${s}">${s}</a></p>` : `<p>${h(s)}</p>`)).join('')}</div>
<section class="klucz"><h2>${T.klucz}</h2>${klucz.join('')}</section>
</body></html>
`
}

const out = new URL('../eksport/', import.meta.url)
let ile = 0
for (const lang of ['pl', 'en', 'lv'] as const) {
  const dir = new URL(`${lang}/`, out)
  mkdirSync(dir, { recursive: true })
  for (const u of unitsIn(lang).filter((x) => x.otwarte)) {
    writeFileSync(new URL(`${u.id}.md`, dir), md(u, lang))
    writeFileSync(new URL(`${u.id}.html`, dir), html(u, lang))
    ile++
  }
}
console.log(`eksport/: ${ile} działów × 2 formaty (md, html)${FINANSOWANIE_UE ? ', z informacją o finansowaniu UE' : ''}`)
