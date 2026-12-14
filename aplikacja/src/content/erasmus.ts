import type { Item, RawExercise, Teach, Unit } from './types'

// Ścieżka „Erasmus+ demo”: PROTOTYP formatu mikrolekcji (ok. 5 min) do wniosku KA210-VET „Business & AI in 5 Minutes”.
// Najwyżej 3 lekcje, zawsze bezpłatne (otwarte: bez paywalla). To NIE są lekcje projektu – te powstaną w projekcie z nauczycielami.
// Celowo bez stawek podatków i składek (różnią się w Polsce i na Łotwie i zmieniają się) – lekcje uczą pojęć i nawyków.
// Konwencja jak w kurs.ts: pierwsza opcja = poprawna (aplikacja tasuje przy wyświetlaniu).
// Wersje EN i LV używają euro (inne kwoty, ta sama logika) – patrz content/en/eplus1.ts i content/lv/eplus1.ts.
const c = (q: string, options: string[], explain?: string): RawExercise => ({ kind: 'choice', q, options, explain })
const tf = (q: string, answer: boolean, explain?: string): RawExercise => ({ kind: 'tf', q, answer, explain })
const fill = (q: string, options: string[], explain?: string): RawExercise => ({ kind: 'fill', q, options, explain })
const order = (q: string, tokens: string[], explain?: string): RawExercise => ({ kind: 'order', q, tokens, explain })
const sort = (q: string, buckets: string[], items: [string, number][], explain?: string): RawExercise => ({
  kind: 'sort', q, buckets, items, explain,
})
const teach = (title: string, body: string[], formula?: string, example?: string): Teach => ({
  kind: 'teach', title, body, formula, example,
})

type RawLesson = { id: string; title: string; items: (RawExercise | Teach)[] }
type RawUnit = Omit<Unit, 'lessons'> & { lessons: RawLesson[] }

const raw: RawUnit[] = [
  {
    id: 'eplus1', sciezka: 'erasmus', otwarte: true, title: 'Biznes i AI w 5 minut', subtitle: 'Prototyp: budżet, wycena usługi, sprawdzanie AI', color: 'yellow',
    lessons: [
      {
        id: 'eplus1l1', title: 'Pierwsza pensja i budżet',
        items: [
          teach('Brutto, netto i plan na miesiąc', [
            'Wynagrodzenie brutto to kwota z umowy. Netto to kwota, która trafia na Twoje konto.',
            'Różnica to potrącenia: podatek dochodowy i składki na ubezpieczenia. Ich wysokość zależy od kraju i rodzaju umowy, dlatego zawsze sprawdzaj pasek wynagrodzenia.',
            'Budżet planujesz od kwoty netto. Popularna reguła 50/30/20: połowa na potrzeby, 30% na przyjemności, 20% na oszczędności. To punkt startu, nie sztywny przepis.',
          ], 'Netto = brutto − podatek − składki', 'Masz 4 000 zł netto. Według reguły 50/30/20: 2 000 zł na potrzeby, 1 200 zł na przyjemności, 800 zł na oszczędności.'),
          fill('Kwota zapisana w umowie, przed potrąceniami, to wynagrodzenie ___.', ['brutto', 'netto', 'roczne', 'minimalne'], 'Brutto to kwota przed potrąceniami. Netto zostaje po odjęciu podatku i składek.'),
          tf('Na konto zwykle wpływa mniej, niż wynosi wynagrodzenie brutto.', true, 'Pracodawca potrąca podatek i składki, więc netto jest niższe niż brutto.'),
          c('Masz 4 000 zł netto i stosujesz regułę 50/30/20. Ile odkładasz co miesiąc?', ['800 zł', '1 200 zł', '2 000 zł', '400 zł'], '20% z 4 000 zł to 800 zł.'),
          sort('Do której części budżetu?', ['Potrzeby', 'Przyjemności', 'Oszczędności'], [
            ['Czynsz', 0],
            ['Bilet miesięczny', 0],
            ['Koncert', 1],
            ['Nowa gra', 1],
            ['Fundusz awaryjny', 2],
          ]),
          c('Co warto sprawdzić na pasku wynagrodzenia?', ['Kwotę brutto, potrącenia i kwotę netto', 'Tylko logo firmy', 'Tylko datę wydruku', 'Nic, to formalność'], 'Pasek pokazuje, skąd bierze się Twoja wypłata. Błąd w godzinach albo stawce szybciej wyłapiesz, gdy go czytasz.'),
        ],
      },
      {
        id: 'eplus1l2', title: 'Ile kosztuje moja usługa?',
        items: [
          teach('Cena, która się opłaca', [
            'Cena usługi musi pokryć koszty: materiały, Twój czas i część kosztów stałych (np. narzędzia, dojazd, telefon).',
            'Do kosztów dodajesz marżę, czyli zysk. Bez niej pracujesz, ale nie rozwijasz firmy.',
            'Sprawdź też ceny konkurencji. Nie musisz być najtańszy: klient płaci za jakość, terminowość i zaufanie.',
          ], 'Cena = materiały + czas × stawka + marża', 'Naprawa roweru: części 30 zł, 1 godzina pracy po 60 zł. Koszt: 90 zł. Marża 20%: 18 zł. Cena: 108 zł.'),
          c('Części kosztują 30 zł, praca trwa 1 godzinę, a Twoja stawka to 60 zł za godzinę. Jaki jest koszt usługi?', ['90 zł', '60 zł', '30 zł', '120 zł'], '30 zł + 1 × 60 zł = 90 zł.'),
          c('Koszt usługi to 90 zł. Dodajesz marżę 20%. Jaka jest cena?', ['108 zł', '110 zł', '92 zł', '180 zł'], '20% z 90 zł to 18 zł. 90 + 18 = 108 zł.'),
          tf('Jeśli cena pokrywa tylko materiały, usługa się opłaca.', false, 'Za darmo oddajesz wtedy swój czas i koszty stałe. Cena musi pokryć wszystkie koszty i dać zysk.'),
          order('Ułóż kroki wyceny usługi', ['Policz materiały', 'Oszacuj czas pracy', 'Dolicz koszty stałe', 'Dodaj marżę', 'Porównaj z konkurencją'], 'Najpierw koszty, potem zysk, na końcu sprawdzenie na rynku.'),
          fill('Część ceny, która zostaje dla Ciebie po pokryciu kosztów, to ___.', ['marża', 'rabat', 'zaliczka', 'faktura'], 'Marża to zysk zawarty w cenie.'),
        ],
      },
      {
        id: 'eplus1l3', title: 'Sprawdzam odpowiedź AI',
        items: [
          teach('AI pomaga, Ty odpowiadasz', [
            'Czat AI pisze płynnie, ale może podać nieprawdziwe fakty, liczby albo źródła. Mówimy wtedy o halucynacji.',
            'Ważne informacje sprawdzaj w wiarygodnym źródle: na stronie urzędu, w przepisach, u producenta, u nauczyciela.',
            'Nie wklejaj do czatu danych osobowych ani poufnych informacji firmy. Gdy korzystasz z AI w szkole lub pracy, trzymaj się zasad, które tam obowiązują.',
          ], undefined, 'AI podało termin złożenia dokumentu. Zanim go zapiszesz, sprawdzasz go na oficjalnej stronie urzędu.'),
          tf('Jeśli odpowiedź AI brzmi pewnie, to znaczy, że jest prawdziwa.', false, 'Pewny ton nic nie mówi o prawdzie. AI może się mylić równie pewnie, jak ma rację.'),
          c('AI podało przepis i numer artykułu. Co robisz?', ['Sprawdzam go w oficjalnym tekście przepisów', 'Kopiuję bez sprawdzania', 'Pytam AI, czy jest pewne', 'Zmieniam numer na inny'], 'AI może wymyślić numer artykułu. Źródłem prawdy jest oficjalny tekst.'),
          sort('Czy to wkleić do publicznego czatu AI?', ['Można', 'Nie wklejać'], [
            ['Ogólne pytanie o budżet domowy', 0],
            ['Prośba o poprawienie mojego CV bez danych kontaktowych', 0],
            ['Numer dowodu osobistego klienta', 1],
            ['Hasło do konta firmowego', 1],
            ['Poufny cennik firmy', 1],
          ]),
          order('Ułóż kroki odpowiedzialnego korzystania z AI', ['Zadaj jasne pytanie', 'Przeczytaj odpowiedź krytycznie', 'Sprawdź fakty w źródle', 'Popraw i dopisz własne wnioski'], 'AI daje szkic. Za ostateczną wersję odpowiadasz Ty.'),
          fill('Nieprawdziwą informację, którą AI podaje jak fakt, nazywamy ___.', ['halucynacją', 'aktualizacją', 'kompilacją', 'kopią zapasową'], 'Halucynacja to zmyślona treść podana pewnym tonem.'),
        ],
      },
    ],
  },
]

export const erasmusUnits: Unit[] = raw.map((u) => ({
  ...u,
  lessons: u.lessons.map((l) => ({
    id: l.id,
    title: l.title,
    items: l.items.map((it, i): Item => ({ ...it, id: `${l.id}-${i}` }) as Item),
  })),
}))
