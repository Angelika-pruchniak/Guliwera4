import type { Item, Unit } from './types'

// Tłumaczenia treści lekcji. Źródłem jest polska treść w kurs.ts i ai.ts (struktura, id, poprawne odpowiedzi).
// Plik tłumaczenia ma ten sam układ: te same lekcje, te same ćwiczenia w tej samej kolejności, tylko inne teksty.
// - choice/fill: PIERWSZA opcja jest poprawna (jak w PL),
// - tf: odpowiedź (prawda/fałsz) bierzemy z PL,
// - match: pary w tej samej kolejności co w PL,
// - order: kafelki w poprawnej kolejności (jak w PL),
// - sort: szuflady w tej samej kolejności co w PL, a przy każdym elemencie tylko tekst – numer szuflady bierzemy z PL.
// Test content.test.ts pilnuje zgodności (liczba pytań, opcji, par, typ ćwiczenia).

export type ItemTr =
  | { kind: 'teach'; title: string; body: string[]; formula?: string; example?: string }
  | { kind: 'choice' | 'fill'; q: string; options: string[]; explain?: string }
  | { kind: 'tf'; q: string; explain?: string }
  | { kind: 'match'; q: string; pairs: [string, string][]; explain?: string }
  | { kind: 'order'; q: string; tokens: string[]; explain?: string }
  | { kind: 'sort'; q: string; buckets: string[]; items: string[]; explain?: string }
export type LessonTr = { title: string; items: ItemTr[] }
export type UnitTr = { title: string; subtitle: string; lessons: Record<string, LessonTr> }
/** Tłumaczenie działów: klucz = id działu (u1, ai1…). */
export type ContentTr = Record<string, UnitTr>

/** Czy tłumaczenie ćwiczenia pasuje do polskiego źródła (ten sam typ i te same długości list). */
export function zgodne(src: Item, tr: ItemTr | undefined): tr is ItemTr {
  if (!tr || tr.kind !== src.kind) return false
  switch (src.kind) {
    case 'teach': return tr.kind === 'teach' && tr.body.length === src.body.length && !!tr.formula === !!src.formula && !!tr.example === !!src.example
    case 'choice':
    case 'fill': return (tr.kind === 'choice' || tr.kind === 'fill') && tr.options.length === src.options.length
    case 'tf': return true
    case 'match': return tr.kind === 'match' && tr.pairs.length === src.pairs.length
    case 'order': return tr.kind === 'order' && tr.tokens.length === src.tokens.length
    case 'sort': return tr.kind === 'sort' && tr.buckets.length === src.buckets.length && tr.items.length === src.items.length
  }
}

function itemTr(src: Item, tr: ItemTr | undefined): Item {
  if (!zgodne(src, tr)) return src // brak albo niezgodne tłumaczenie: zostaje źródło
  const explain = 'explain' in tr && 'explain' in src && src.explain ? tr.explain ?? src.explain : undefined
  switch (src.kind) {
    case 'teach': { const t = tr as Extract<ItemTr, { kind: 'teach' }>; return { ...src, title: t.title, body: t.body, formula: t.formula, example: t.example } }
    case 'choice':
    case 'fill': { const t = tr as Extract<ItemTr, { kind: 'choice' | 'fill' }>; return { ...src, q: t.q, options: t.options, explain } }
    case 'tf': return { ...src, q: (tr as Extract<ItemTr, { kind: 'tf' }>).q, explain }
    case 'match': { const t = tr as Extract<ItemTr, { kind: 'match' }>; return { ...src, q: t.q, pairs: t.pairs, explain } }
    case 'order': { const t = tr as Extract<ItemTr, { kind: 'order' }>; return { ...src, q: t.q, tokens: t.tokens, explain } }
    case 'sort': { const t = tr as Extract<ItemTr, { kind: 'sort' }>; return { ...src, q: t.q, buckets: t.buckets, items: src.items.map(([, b], i) => [t.items[i], b] as [string, number]), explain } }
  }
}

/** Nakłada tłumaczenia na działy. Kolejne słowniki to rezerwy (np. [lv, en]); brakujące teksty zostają z PL. */
export function przetlumacz(units: Unit[], ...dicts: (ContentTr | undefined)[]): Unit[] {
  return units.map((u) => {
    const uTr = dicts.map((d) => d?.[u.id]).filter((x): x is UnitTr => !!x)
    return {
      ...u,
      title: uTr[0]?.title ?? u.title,
      subtitle: uTr[0]?.subtitle ?? u.subtitle,
      lessons: u.lessons.map((l) => {
        const lTr = uTr.map((x) => x.lessons[l.id]).filter((x): x is LessonTr => !!x)
        return {
          ...l,
          title: lTr[0]?.title ?? l.title,
          items: l.items.map((it, i) => itemTr(it, lTr.map((x) => x.items[i]).find((x) => zgodne(it, x)))),
        }
      }),
    }
  })
}
