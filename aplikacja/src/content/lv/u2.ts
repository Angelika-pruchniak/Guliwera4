import type { UnitTr } from '../tlumaczenia'

// u2: Metryki biznesu – tłumaczenie LV. Źródło: kurs.ts.
export default {
  title: "Metryki biznesu",
  subtitle: "GMV, AOV, CAC, LTV, churn, MRR",
  lessons: {
    u2l1: {
      title: "GMV, AOV i konwersja",
      items: [
        { kind: 'teach', title: "Liczby każdego sklepu", body: [
          "GMV (Gross Merchandise Value) to łączna wartość towarów sprzedanych przez platformę, przed odjęciem zwrotów i prowizji. To nie jest przychód platformy!",
          "AOV (Average Order Value) to średnia wartość zamówienia.",
          "Konwersja (CR) to odsetek odwiedzin, które kończą się zakupem.",
        ], formula: "AOV = przychód ÷ liczba zamówień\nKonwersja = zamówienia ÷ odwiedziny", example: "Marketplace z GMV 10 mln zł i prowizją 10% ma przychód ok. 1 mln zł." },
        { kind: 'choice', q: "Marketplace: GMV 50 mln zł, prowizja 8%. Jaki jest przybliżony przychód platformy?", options: ["4 mln zł","50 mln zł","8 mln zł","46 mln zł"], explain: "Platforma zarabia na prowizji: 8% × 50 mln = 4 mln zł." },
        { kind: 'tf', q: "GMV marketplace’u to jego przychód w rachunku zysków i strat.", explain: "GMV to wartość transakcji. Przychód marketplace’u to zwykle prowizje i opłaty." }, // FAŁSZ
        { kind: 'choice', q: "Sklep: 200 zamówień, przychód 30 000 zł. Ile wynosi AOV?", options: ["150 zł","6 000 zł","200 zł","300 zł"], explain: "30 000 ÷ 200 = 150 zł." },
        { kind: 'choice', q: "10 000 odwiedzin, 250 zamówień. Jaka jest konwersja?", options: ["2,5%","25%","0,25%","40%"], explain: "250 ÷ 10 000 = 0,025, czyli 2,5%." },
        { kind: 'match', q: "Połącz skrót z opisem", pairs: [
          ["GMV","Wartość wszystkich transakcji"],
          ["AOV","Średnia wartość zamówienia"],
          ["CR","Odsetek wizyt z zakupem"],
        ] },
        { kind: 'fill', q: "Przychód sklepu = ruch × konwersja × ___.", options: ["AOV","CAPEX","churn","EBITDA"], explain: "To najprostsze „równanie sklepu”. Żeby rosnąć, zwiększasz ruch, konwersję albo wartość koszyka." },
      ],
    },
    u2l2: {
      title: "CAC i LTV",
      items: [
        { kind: 'teach', title: "Ile kosztuje klient i ile jest wart", body: [
          "CAC (Customer Acquisition Cost) to koszt pozyskania jednego klienta: wydatki na marketing i sprzedaż podzielone przez liczbę nowych klientów.",
          "LTV (Lifetime Value) to wartość klienta w czasie: ile marży przynosi przez cały okres współpracy.",
          "Zdrowy biznes ma LTV wyraźnie większe od CAC. Często podaje się orientacyjnie proporcję 3:1.",
        ], formula: "CAC = koszty pozyskania ÷ nowi klienci\nLTV ≈ przychód mies. × marża × liczba miesięcy" },
        { kind: 'choice', q: "Wydałaś 20 000 zł na kampanię i pozyskałaś 400 klientów. Ile wynosi CAC?", options: ["50 zł","400 zł","20 zł","8 000 zł"], explain: "20 000 ÷ 400 = 50 zł." },
        { kind: 'choice', q: "Klient płaci 100 zł/mies., marża 60%, zostaje średnio 10 miesięcy. Ile wynosi LTV (na marży)?", options: ["600 zł","1 000 zł","60 zł","6 000 zł"], explain: "100 × 60% × 10 = 600 zł." },
        { kind: 'tf', q: "LTV = 300 zł, CAC = 500 zł. Każdy nowy klient zarabia dla firmy.", explain: "Płacisz 500 zł za klienta, który przyniesie 300 zł marży, więc tracisz 200 zł na każdym." }, // FAŁSZ
        { kind: 'choice', q: "Który ruch najbardziej bezpośrednio podnosi LTV?", options: ["Zatrzymanie klientów na dłużej","Większy budżet reklamowy","Nowe logo","Więcej spotkań wewnętrznych"] },
        { kind: 'match', q: "Połącz skrót z opisem", pairs: [
          ["CAC","Koszt pozyskania klienta"],
          ["LTV","Wartość klienta w czasie"],
          ["Payback","Czas zwrotu kosztu pozyskania"],
        ] },
        { kind: 'choice', q: "LTV:CAC = 3:1. Co to znaczy?", options: ["Klient przynosi 3× więcej marży, niż kosztuje jego pozyskanie","Pozyskanie klienta kosztuje 3× więcej, niż on przynosi","Firma ma 3 klientów","Kampania trwa 3 miesiące"] },
      ],
    },
    u2l3: {
      title: "Churn, MRR i ARR",
      items: [
        { kind: 'teach', title: "Abonamenty i odejścia", body: [
          "MRR (Monthly Recurring Revenue) to miesięczny powtarzalny przychód z abonamentów. ARR to roczny powtarzalny przychód: MRR × 12.",
          "Churn to odsetek klientów (albo przychodu), który odchodzi w danym okresie.",
          "Mały miesięczny churn szybko się kumuluje. To cichy zabójca firm abonamentowych.",
        ], formula: "ARR = MRR × 12\nChurn = odeszli ÷ klienci na początku okresu" },
        { kind: 'choice', q: "MRR = 50 000 zł. Ile wynosi ARR?", options: ["600 000 zł","50 000 zł","500 000 zł","4 167 zł"] },
        { kind: 'choice', q: "Na początku miesiąca 1 000 klientów, odeszło 30. Jaki jest churn miesięczny?", options: ["3%","30%","0,3%","97%"] },
        { kind: 'tf', q: "Churn 5% miesięcznie to drobiazg, bo to tylko 5%.", explain: "Po roku zostaje ok. 0,95¹² ≈ 54% klientów, więc prawie połowa odchodzi." }, // FAŁSZ
        { kind: 'choice', q: "Churn wynosi 5% miesięcznie. Ile średnio zostaje klient?", options: ["ok. 20 miesięcy","ok. 5 miesięcy","ok. 12 miesięcy","ok. 95 miesięcy"], explain: "Przybliżenie: 1 ÷ churn = 1 ÷ 0,05 = 20 miesięcy." },
        { kind: 'sort', q: "Co podnosi, a co obniża MRR?", buckets: ["Podnosi MRR","Obniża MRR"], items: [
          "Nowy klient na abonamencie", // → Podnosi MRR
          "Klient rezygnuje", // → Obniża MRR
          "Klient przechodzi na wyższy pakiet", // → Podnosi MRR
          "Klient przechodzi na tańszy pakiet", // → Obniża MRR
        ] },
        { kind: 'fill', q: "Odsetek klientów, którzy rezygnują z usługi, to ___.", options: ["churn","upsell","CAPEX","GMV"] },
      ],
    },
  },
} satisfies UnitTr
