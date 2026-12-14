import type { UnitTr } from '../tlumaczenia'

// u1: Język pieniędzy – tłumaczenie LV. Źródło: kurs.ts.
export default {
  title: "Język pieniędzy",
  subtitle: "Przychód, zysk, EBITDA, OPEX i CAPEX",
  lessons: {
    u1l1: {
      title: "Przychód, koszt, zysk",
      items: [
        { kind: 'teach', title: "Trzy słowa, które musisz znać", body: [
          "Przychód (ang. revenue) to pieniądze ze sprzedaży, zanim cokolwiek odejmiesz.",
          "Zysk (ang. profit) to to, co zostaje po odjęciu kosztów.",
          "Marża pokazuje zysk jako procent przychodu. Dzięki niej porównasz małą kawiarnię z siecią.",
        ], formula: "Zysk = przychód − koszty\nMarża = zysk ÷ przychód", example: "Kawiarnia sprzedała kawy za 10 000 zł, koszty wyniosły 7 000 zł. Zysk: 3 000 zł, marża: 30%." },
        { kind: 'choice', q: "Kawiarnia: przychody 20 000 zł, koszty 15 000 zł. Ile wynosi zysk?", options: ["5 000 zł","35 000 zł","15 000 zł","20 000 zł"], explain: "Zysk = 20 000 − 15 000 = 5 000 zł." },
        { kind: 'choice', q: "Jaka jest marża zysku w tej kawiarni (zysk 5 000 zł, przychód 20 000 zł)?", options: ["25%","75%","5%","33%"], explain: "5 000 ÷ 20 000 = 0,25, czyli 25%." },
        { kind: 'tf', q: "Przychód i zysk to to samo.", explain: "Przychód to wpływy ze sprzedaży. Zysk zostaje dopiero po odjęciu kosztów." }, // FAŁSZ
        { kind: 'match', q: "Połącz pojęcie z opisem", pairs: [
          ["Przychód","Wpływy ze sprzedaży"],
          ["Koszt","To, co wydajesz, by działać"],
          ["Zysk","Przychód minus koszty"],
          ["Marża","Zysk jako % przychodu"],
        ] },
        { kind: 'fill', q: "„Revenue” po polsku to ___.", options: ["przychód","zysk","koszt","marża"], explain: "Revenue = przychód (czasem „sprzedaż”). Profit = zysk." },
        { kind: 'choice', q: "Marża brutto (gross margin) to zysk po odjęciu od przychodu…", options: ["kosztu wytworzenia sprzedanych produktów","wszystkich kosztów i podatków","tylko podatku","wynagrodzeń zarządu"], explain: "Marża brutto = (przychód − koszt sprzedanych towarów, tzw. COGS) ÷ przychód. Pozostałe koszty odejmuje się niżej w rachunku." },
      ],
    },
    u1l2: {
      title: "EBITDA i EBIT",
      items: [
        { kind: 'teach', title: "EBITDA bez tajemnic", body: [
          "EBITDA to skrót od Earnings Before Interest, Taxes, Depreciation and Amortization, czyli zysk przed odsetkami, podatkami i amortyzacją.",
          "Pokazuje, ile zarabia sama działalność operacyjna. Pomija sposób finansowania (odsetki), podatki i księgowe rozkładanie inwestycji w czasie (amortyzację).",
          "EBIT to zysk operacyjny: EBITDA minus amortyzacja.",
        ], formula: "EBITDA = EBIT + amortyzacja", example: "Przychody 1 000, koszty operacyjne bez amortyzacji 700, czyli EBITDA = 300. Amortyzacja 100, czyli EBIT = 200." },
        { kind: 'choice', q: "Co oznacza litera „D” w skrócie EBITDA?", options: ["Depreciation, czyli amortyzację środków trwałych","Debt, czyli dług","Dividends, czyli dywidendy","Discount, czyli rabat"], explain: "D = depreciation, A = amortization. Obie litery to amortyzacja: środków trwałych i wartości niematerialnych." },
        { kind: 'choice', q: "EBIT = 200 tys. zł, amortyzacja = 50 tys. zł. Ile wynosi EBITDA?", options: ["250 tys. zł","150 tys. zł","200 tys. zł","50 tys. zł"], explain: "EBITDA = EBIT + amortyzacja = 200 + 50 = 250 tys. zł." },
        { kind: 'tf', q: "EBITDA uwzględnia koszty odsetek od kredytu.", explain: "„I” = interest, czyli odsetki. EBITDA liczymy przed odsetkami, więc ich nie odejmuje." }, // FAŁSZ
        { kind: 'order', q: "Ułóż poziomy zysku od góry rachunku w dół", tokens: ["Przychody","EBITDA","EBIT","Zysk przed opodatkowaniem","Zysk netto"], explain: "Od przychodów odejmujemy koszty operacyjne (EBITDA), potem amortyzację (EBIT), odsetki (zysk przed opodatkowaniem) i podatek (zysk netto)." },
        { kind: 'choice', q: "Po co inwestorzy często patrzą na EBITDA?", options: ["By porównać wyniki operacyjne firm o różnym zadłużeniu i inwestycjach","Bo to kwota gotówki na koncie","Bo to zysk po podatkach","Bo tak każe ustawa"], explain: "EBITDA ułatwia porównania. Ale to nie gotówka i nie widać w niej potrzeb inwestycyjnych." },
        { kind: 'tf', q: "Wysoka EBITDA zawsze oznacza, że firma ma dużo gotówki.", explain: "Firma z wysoką EBITDA może dużo wydawać na inwestycje, spłatę długu czy zapasy. Gotówkę widać w przepływach pieniężnych." }, // FAŁSZ
      ],
    },
    u1l3: {
      title: "OPEX i CAPEX",
      items: [
        { kind: 'teach', title: "Wydatek na dziś czy na lata?", body: [
          "OPEX (operating expenditure) to bieżące wydatki operacyjne: pensje, czynsz, marketing, abonamenty. Od razu trafiają w koszty.",
          "CAPEX (capital expenditure) to wydatki inwestycyjne na aktywa służące latami: maszyny, budynki, serwery. Trafiają do aktywów i stopniowo „schodzą” w koszty przez amortyzację.",
        ], example: "Abonament za chmurę to OPEX. Kupno własnej serwerowni to CAPEX." },
        { kind: 'sort', q: "Do której szuflady?", buckets: ["OPEX","CAPEX"], items: [
          "Pensje zespołu", // → OPEX
          "Nowa linia produkcyjna", // → CAPEX
          "Kampania reklamowa", // → OPEX
          "Budowa magazynu", // → CAPEX
          "Rachunek za prąd", // → OPEX
        ] },
        { kind: 'tf', q: "Przejście z własnych serwerów na chmurę w abonamencie zamienia CAPEX na OPEX.", explain: "Zamiast kupować sprzęt (CAPEX) płacisz co miesiąc (OPEX). Nie zamrażasz gotówki na start." }, // PRAWDA
        { kind: 'tf', q: "Zakup maszyny za 2 mln zł (CAPEX) obniża EBITDA w roku zakupu o 2 mln zł.", explain: "CAPEX trafia do aktywów. W koszty wchodzi przez amortyzację, której EBITDA nie odejmuje. Dlatego patrz też na przepływy pieniężne." }, // FAŁSZ
        { kind: 'fill', q: "Bieżące wydatki na prowadzenie firmy to ___.", options: ["OPEX","CAPEX","EBITDA","GMV"] },
        { kind: 'choice', q: "Amortyzacja to…", options: ["rozłożenie kosztu środka trwałego na lata jego używania","rata kredytu","podatek od maszyn","rabat od dostawcy"] },
        { kind: 'choice', q: "Firma kupuje linię produkcyjną za 3 mln zł na 10 lat. Jak to zwykle ujmuje?", options: ["Jako CAPEX: środek trwały amortyzowany przez lata","Jako OPEX w całości w miesiącu zakupu","Jako przychód","Wcale, bo to inwestycja"] },
      ],
    },
  },
} satisfies UnitTr
