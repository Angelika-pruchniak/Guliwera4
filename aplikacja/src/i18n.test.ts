import { describe, expect, it } from 'vitest'
import { detectLang, tIn, type Key } from './i18n'
import { pl, type Entry } from './i18n/pl'
import { en } from './i18n/en'
import { lv } from './i18n/lv'

const vars = (e: Entry) => {
  const texts = typeof e === 'string' ? [e] : Object.values(e).filter((x): x is string => !!x)
  return [...new Set(texts.flatMap((s) => s.match(/\{\w+\}/g) ?? []))].filter((v) => v !== '{n}').sort()
}
const need: Record<string, string[]> = { pl: ['one', 'few', 'many', 'other'], en: ['one', 'other'], lv: ['one', 'other'] }

describe('teksty interfejsu', () => {
  const keys = Object.keys(pl) as Key[]
  for (const [name, dict] of [['en', en], ['lv', lv]] as const) {
    it(`${name}: ma wszystkie klucze i te same zmienne co PL`, () => {
      expect(Object.keys(dict).sort()).toEqual([...keys].sort())
      for (const k of keys) expect(vars(dict[k]), `${name} ${k}`).toEqual(vars(pl[k]))
    })
  }
  it('formy liczby mnogiej są kompletne dla każdego języka', () => {
    for (const [name, dict] of [['pl', pl], ['en', en], ['lv', lv]] as const) {
      for (const k of keys) {
        const e = (dict as Record<string, Entry>)[k]
        if (typeof e === 'string') continue
        for (const f of need[name]) expect(e[f as keyof typeof e], `${name} ${k} ${f}`).toBeTruthy()
      }
    }
  })
  it('odmienia przez liczbę (Intl.PluralRules)', () => {
    expect(tIn('pl', 'practice.due', { n: 1 })).toContain('1 pytanie ')
    expect(tIn('pl', 'practice.due', { n: 3 })).toContain('3 pytania ')
    expect(tIn('pl', 'practice.due', { n: 5 })).toContain('5 pytań ')
    expect(tIn('pl', 'practice.due', { n: 22 })).toContain('22 pytania ')
    expect(tIn('pl', 'practice.due', { n: 12 })).toContain('12 pytań ')
    expect(tIn('en', 'practice.due', { n: 1 })).toContain('1 question ')
    expect(tIn('en', 'practice.due', { n: 2 })).toContain('2 questions ')
    expect(tIn('lv', 'practice.due', { n: 21 })).toContain('21 jautājums ')
    expect(tIn('lv', 'practice.due', { n: 11 })).toContain('11 jautājumi ')
    expect(tIn('lv', 'practice.due', { n: 10 })).toContain('10 jautājumi ')
  })
  it('wstawia zmienne i formatuje liczby w języku', () => {
    expect(tIn('en', 'profile.toNext', { xp: 1200, next: 1400 })).toBe('1,200 / 1,400 XP to the next level')
    expect(tIn('pl', 'test.jump', { title: 'Strategia' })).toBe('Przeskakujesz do działu „Strategia”.')
  })
  it('wykrywa język przeglądarki, rezerwowo PL', () => {
    expect(detectLang(['lv-LV', 'en'])).toBe('lv')
    expect(detectLang(['de-DE', 'en-US'])).toBe('en')
    expect(detectLang(['de-DE'])).toBe('pl')
    expect(detectLang([])).toBe('pl')
  })
})
