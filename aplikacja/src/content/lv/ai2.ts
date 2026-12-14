import type { UnitTr } from '../tlumaczenia'

// ai2: Promptowanie – tłumaczenie LV. Źródło: ai.ts.
export default {
  title: "Promptowanie",
  subtitle: "Rola, kontekst, zadanie, format i przykłady",
  lessons: {
    ai2l1: {
      title: "Dobry prompt w 5 krokach",
      items: [
        { kind: 'teach', title: "Przepis na prompt", body: [
          "Rola: kim ma być AI („Jesteś doświadczoną specjalistką HR”).",
          "Kontekst: dla kogo, po co, w jakiej sytuacji.",
          "Zadanie: jedno konkretne polecenie.",
          "Format: długość, forma (lista, tabela, mail), ton.",
          "Przykład: pokaż, jak ma wyglądać wynik, jeśli to możliwe.",
        ], formula: "Rola + Kontekst + Zadanie + Format (+ Przykład)", example: "Słaby: „Napisz post o urlopie”.\nDobry: „Jesteś copywriterką. Piszę do zespołu 12 osób, że od stycznia urlop planujemy do 15. dnia miesiąca. Napisz krótki, ciepły komunikat na Slacka, max 5 zdań, z jednym emoji.”" },
        { kind: 'order', q: "Ułóż elementy dobrego promptu w zalecanej kolejności", tokens: ["Rola","Kontekst","Zadanie","Format"] },
        { kind: 'choice', q: "Który prompt da najlepszy wynik?", options: ["„Jesteś trenerką sprzedaży. Mój zespół (5 osób) boi się dzwonić do klientów. Daj 3 ćwiczenia na 15 minut, w formie listy.”","„Daj ćwiczenia.”","„Pomóż mi z zespołem.”","„Sprzedaż, ćwiczenia, szybko!!!”"] },
        { kind: 'fill', q: "Część promptu, która mówi, czy wynik ma być tabelą, listą czy mailem, to ___.", options: ["format","rola","model","kontekst"] },
        { kind: 'tf', q: "Im krótszy prompt, tym zawsze lepsza odpowiedź.", explain: "Krótki prompt zmusza AI do zgadywania. Kontekst i format zwykle bardzo poprawiają wynik." }, // FAŁSZ
      ],
    },
    ai2l2: {
      title: "Przykłady i iteracja",
      items: [
        { kind: 'teach', title: "Rozmowa, nie jeden strzał", body: [
          "Pierwsza odpowiedź to szkic. Najlepsze wyniki daje 2–3 rundy poprawek: „krócej”, „bardziej po ludzku”, „dodaj przykład z liczbami”.",
          "Przykład w promptcie (jeden lub kilka) uczy AI Twojego stylu szybciej niż długi opis.",
          "Możesz poprosić AI, żeby najpierw zadało Ci pytania: „Zanim napiszesz, zadaj mi 3 pytania, których potrzebujesz”.",
        ] },
        { kind: 'choice', q: "AI napisało mail, ale jest zbyt oficjalny. Co robisz?", options: ["Piszę: „Przepisz cieplej i krócej, jak do koleżanki z pracy”","Kasuję rozmowę i rezygnuję","Kopiuję go bez zmian","Piszę ten sam prompt jeszcze raz słowo w słowo"] },
        { kind: 'tf', q: "Podanie przykładu oczekiwanego wyniku zwykle pomaga AI trafić w Twój styl." }, // PRAWDA
        { kind: 'choice', q: "Jak sprawić, żeby AI dopytało o brakujące informacje?", options: ["Napisać: „Zanim zaczniesz, zadaj mi pytania, których potrzebujesz”","Nie da się tego zrobić","Napisać prompt po angielsku","Dodać dużo wykrzykników"] },
        { kind: 'order', q: "Ułóż kroki pracy z AI nad ważnym tekstem", tokens: ["Prompt z kontekstem","Pierwszy szkic","Poprawki w 2–3 rundach","Sprawdzenie faktów","Publikacja"] },
      ],
    },
    ai2l3: {
      title: "Prompty do zadań managera",
      items: [
        { kind: 'teach', title: "Gotowe wzory", body: [
          "Streszczenie: „Streść to w 5 punktach dla zarządu. Na końcu: 1 ryzyko i 1 decyzja do podjęcia.”",
          "Feedback: „Pomóż mi przygotować rozmowę z pracownikiem, który spóźnia się z raportami. Model SBI, ton spokojny, 3 pytania otwarte.”",
          "Decyzja: „Porównaj opcję A i B w tabeli: koszt, czas, ryzyko, wpływ na klienta. Na końcu rekomendacja z uzasadnieniem.”",
        ] },
        { kind: 'match', q: "Połącz zadanie z dobrym formatem odpowiedzi", pairs: [
          ["Porównanie dwóch ofert","Tabela z kryteriami"],
          ["Notatka dla zarządu","5 punktów + decyzja"],
          ["Plan spotkania","Agenda z czasami"],
          ["Komunikat do zespołu","Krótki mail lub wiadomość"],
        ] },
        { kind: 'choice', q: "Chcesz, żeby AI pomogło wybrać dostawcę. Najlepszy prompt to…", options: ["„Porównaj dostawców A i B w tabeli: cena, termin, jakość, ryzyko. Daj rekomendację i napisz, czego Ci brakuje do pewnej decyzji.”","„Który lepszy?”","„Wybierz za mnie.”","„Napisz coś o dostawcach.”"] },
        { kind: 'tf', q: "Warto prosić AI, żeby napisało, czego nie wie albo czego mu brakuje.", explain: "To zmniejsza ryzyko zmyślania i pokazuje, co musisz uzupełnić." }, // PRAWDA
        { kind: 'fill', q: "Do przygotowania rozmowy z feedbackiem możesz poprosić AI o użycie modelu ___ (sytuacja, zachowanie, wpływ).", options: ["SBI","BCG","ROI","MRR"], explain: "SBI: Situation, Behavior, Impact – sytuacja, zachowanie, wpływ." },
      ],
    },
  },
} satisfies UnitTr
