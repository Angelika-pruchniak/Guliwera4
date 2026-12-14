import { describe, expect, it } from 'vitest'
import { flatLessons, quickExercises, units } from './content'
import { isExercise } from './content/types'

describe('treść kursu', () => {
  const all = flatLessons.flatMap((l) => l.items)

  it('ma unikalne identyfikatory', () => {
    expect(new Set(all.map((i) => i.id)).size).toBe(all.length)
  })

  it('każda lekcja zaczyna się od ściągi i ma min. 4 ćwiczenia', () => {
    for (const l of flatLessons) {
      expect(l.items[0].kind, l.id).toBe('teach')
      expect(l.items.filter(isExercise).length, l.id).toBeGreaterThanOrEqual(4)
    }
  })

  it('ćwiczenia są poprawnie zbudowane', () => {
    for (const e of all.filter(isExercise)) {
      if (e.kind === 'choice' || e.kind === 'fill') {
        expect(e.options.length, e.id).toBeGreaterThanOrEqual(3)
        expect(new Set(e.options).size, e.id).toBe(e.options.length)
      }
      if (e.kind === 'fill') expect(e.q.split('___').length, e.id).toBe(2)
      if (e.kind === 'match') {
        expect(new Set(e.pairs.map((p) => p[0])).size, e.id).toBe(e.pairs.length)
        expect(new Set(e.pairs.map((p) => p[1])).size, e.id).toBe(e.pairs.length)
      }
      if (e.kind === 'order') expect(new Set(e.tokens).size, e.id).toBe(e.tokens.length)
      if (e.kind === 'sort') {
        expect(new Set(e.items.map((i) => i[0])).size, e.id).toBe(e.items.length)
        for (const [, b] of e.items) expect(b, e.id).toBeLessThan(e.buckets.length)
        // każda szuflada użyta co najmniej raz
        e.buckets.forEach((_, bi) => expect(e.items.some(([, b]) => b === bi), e.id).toBe(true))
      }
    }
  })

  it('każdy dział ma pytania do testu poziomującego', () => {
    units.forEach((_, i) => expect(quickExercises(i).length).toBeGreaterThanOrEqual(4))
  })
})

import { unitsPl, unitsIn } from './content'
import { zgodne, type ContentTr } from './content/tlumaczenia'
import { en } from './content/en'
import { lv } from './content/lv'

describe('tłumaczenia treści', () => {
  const sprawdz = (name: string, dict: ContentTr, wymagane: string[]) => {
    it(`${name}: tłumaczenie pasuje do polskiego źródła`, () => {
      for (const u of unitsPl) {
        const uTr = dict[u.id]
        if (!wymagane.includes(u.id) && !uTr) continue
        expect(uTr, `${name} ${u.id}`).toBeTruthy()
        expect(Object.keys(uTr.lessons).sort(), `${name} ${u.id} lekcje`).toEqual(u.lessons.map((l) => l.id).sort())
        for (const l of u.lessons) {
          const lTr = uTr.lessons[l.id]
          expect(lTr.items.length, `${name} ${l.id} liczba pozycji`).toBe(l.items.length)
          l.items.forEach((it, i) => {
            const tr = lTr.items[i]
            expect(zgodne(it, tr), `${name} ${it.id} (${it.kind}) niezgodne z PL`).toBe(true)
            if (it.kind !== 'teach') expect(!!(tr as { explain?: string }).explain, `${name} ${it.id} wyjaśnienie`).toBe(!!it.explain)
          })
        }
      }
    })
  }
  sprawdz('en', en, unitsPl.map((u) => u.id))
  sprawdz('lv', lv, ['u1', 'u2', 'ai1', 'ai2', 'eplus1'])

  for (const lang of ['en', 'lv'] as const) {
    it(`${lang}: ćwiczenia po tłumaczeniu są poprawnie zbudowane i bez polskich znaków`, () => {
      const items = unitsIn(lang).flatMap((u) => [u.title, u.subtitle, ...u.lessons.flatMap((l) => [l.title, ...l.items.map((x) => JSON.stringify(x))])])
      for (const s of items) expect(s, s).not.toMatch(/[ąćęłńśźżĄĆĘŁŃŚŹŻ]|\bzł\b/)
      for (const e of unitsIn(lang).flatMap((u) => u.lessons.flatMap((l) => l.items)).filter(isExercise)) {
        if (e.kind === 'choice' || e.kind === 'fill') expect(new Set(e.options).size, e.id).toBe(e.options.length)
        if (e.kind === 'fill') expect(e.q.split('___').length, e.id).toBe(2)
        if (e.kind === 'match') {
          expect(new Set(e.pairs.map((p) => p[0])).size, e.id).toBe(e.pairs.length)
          expect(new Set(e.pairs.map((p) => p[1])).size, e.id).toBe(e.pairs.length)
        }
        if (e.kind === 'order') expect(new Set(e.tokens).size, e.id).toBe(e.tokens.length)
        if (e.kind === 'sort') expect(new Set(e.items.map((x) => x[0])).size, e.id).toBe(e.items.length)
      }
    })
  }
})

import { FINANSOWANIE_UE } from './config'

describe('otwarty dostęp', () => {
  it('otwarte (CC BY-NC-SA, bez paywalla) są tylko lekcje prototypu Erasmus+, nie płatne działy', () => {
    expect(unitsPl.filter((u) => u.otwarte).map((u) => u.id)).toEqual(['eplus1'])
    for (const u of unitsPl) if (u.sciezka === 'biznes' || u.sciezka === 'ai' || !u.sciezka) expect(u.otwarte, u.id).toBeFalsy()
  })
  it('informacja o finansowaniu UE jest domyślnie wyłączona', () => {
    expect(FINANSOWANIE_UE).toBe(false)
  })
})
