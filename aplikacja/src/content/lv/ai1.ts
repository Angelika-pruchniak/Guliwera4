import type { UnitTr } from '../tlumaczenia'

// ai1: Rozmowa z chatem – tłumaczenie LV. Źródło: ai.ts.
export default {
  title: "Rozmowa z chatem",
  subtitle: "Jak działa czat AI, gdzie się myli, co mu powierzać",
  lessons: {
    ai1l1: {
      title: "Co to jest czat AI",
      items: [
        { kind: 'teach', title: "Model językowy w 3 zdaniach", body: [
          "Czaty takie jak Claude, ChatGPT czy Gemini działają na dużych modelach językowych (LLM).",
          "Model przewiduje kolejne słowa na podstawie ogromnej liczby tekstów, na których się uczył. Nie „wie” rzeczy jak encyklopedia, tylko układa najbardziej prawdopodobną odpowiedź.",
          "Dlatego świetnie pisze, streszcza i tłumaczy, ale potrafi też pewnym tonem podać nieprawdę.",
        ], example: "Poproś czat o streszczenie maila: zrobi to w sekundę. Poproś o dokładny kurs euro z dzisiaj bez dostępu do internetu: może zgadywać." },
        { kind: 'choice', q: "Co robi model językowy, gdy odpowiada?", options: ["Przewiduje kolejne słowa na podstawie tego, czego się nauczył","Wyszukuje gotową odpowiedź w bazie danych","Łączy się z człowiekiem, który pisze odpowiedź","Kopiuje pierwszą stronę z Google"] },
        { kind: 'tf', q: "Jeśli czat odpowiada pewnym tonem, odpowiedź na pewno jest prawdziwa.", explain: "Pewny ton nie oznacza prawdy. Fakty, liczby i źródła zawsze sprawdzaj." }, // FAŁSZ
        { kind: 'fill', q: "Zmyślona, ale przekonująco brzmiąca odpowiedź AI to tzw. ___.", options: ["halucynacja","iluzja","kompilacja","aktualizacja"], explain: "Halucynacja to odpowiedź, która brzmi wiarygodnie, a jest nieprawdziwa." },
        { kind: 'sort', q: "Do czego czat AI nadaje się dobrze, a gdzie trzeba uważać?", buckets: ["Dobrze się nadaje","Uważaj, sprawdzaj"], items: [
          "Streszczenie długiego tekstu", // → Dobrze się nadaje
          "Pierwsza wersja maila", // → Dobrze się nadaje
          "Burza mózgów na nazwy", // → Dobrze się nadaje
          "Dokładne przepisy prawa i daty", // → Uważaj, sprawdzaj
          "Liczby i statystyki bez źródła", // → Uważaj, sprawdzaj
          "Porady medyczne", // → Uważaj, sprawdzaj
        ] },
      ],
    },
    ai1l2: {
      title: "Okno kontekstu i pamięć",
      items: [
        { kind: 'teach', title: "Czat pamięta tylko tę rozmowę", body: [
          "Model widzi to, co jest w bieżącej rozmowie: Twoje wiadomości, swoje odpowiedzi i załączone pliki. To jest okno kontekstu.",
          "Bardzo długa rozmowa może się „rozmywać”: starsze ustalenia gubią się. Wtedy lepiej zacząć nowy czat i wkleić krótkie podsumowanie.",
          "Niektóre aplikacje mają pamięć między rozmowami albo projekty z plikami. Sprawdź w ustawieniach, co dokładnie jest zapamiętywane.",
        ] },
        { kind: 'choice', q: "Rozmowa ciągnie się od godziny i czat zapomina ustalenia z początku. Co robisz?", options: ["Zaczynam nowy czat i wklejam krótkie podsumowanie ustaleń","Piszę wielkimi literami, żeby się skupił","Powtarzam to samo pytanie 5 razy","Uznaję, że AI się nie nadaje"] },
        { kind: 'tf', q: "Okno kontekstu to wszystko, co model „widzi” w danej rozmowie." }, // PRAWDA
        { kind: 'choice', q: "Gdzie najlepiej trzymać stałe informacje o firmie, do których czat ma wracać?", options: ["W projekcie lub instrukcjach stałych w aplikacji czatu","W każdej wiadomości od nowa, bez zmian","Nigdzie, czat zgadnie","W nazwie konta"] },
        { kind: 'match', q: "Połącz pojęcie z opisem", pairs: [
          ["Prompt","Twoje polecenie dla AI"],
          ["Kontekst","Informacje, które model widzi w rozmowie"],
          ["Halucynacja","Pewna, ale zmyślona odpowiedź"],
          ["Model","Silnik, który generuje odpowiedzi"],
        ] },
      ],
    },
    ai1l3: {
      title: "Bezpieczeństwo i prywatność",
      items: [
        { kind: 'teach', title: "Co wolno wkleić do czatu", body: [
          "Zanim wkleisz dane, sprawdź zasady firmy i ustawienia narzędzia (czy rozmowy służą do trenowania modeli, kto ma do nich dostęp).",
          "Nie wklejaj haseł, numerów kart, danych osobowych klientów ani tajemnic firmy, jeśli firma na to nie pozwala.",
          "Zamiast prawdziwych nazw i danych możesz użyć przykładowych („Klient A”, „Firma X”).",
        ] },
        { kind: 'sort', q: "Co możesz spokojnie wkleić do publicznego czatu, a czego nie?", buckets: ["Zwykle można","Nie wklejaj"], items: [
          "Szkic posta na LinkedIn", // → Zwykle można
          "Publiczny artykuł do streszczenia", // → Zwykle można
          "Dane klienta z PESEL-em", // → Nie wklejaj
          "Hasło do systemu", // → Nie wklejaj
          "Poufna umowa bez zgody firmy", // → Nie wklejaj
          "Ogólne pytanie o formułę w Excelu", // → Zwykle można
        ] },
        { kind: 'choice', q: "Chcesz, żeby czat pomógł przy umowie z prawdziwym klientem. Najbezpieczniej…", options: ["zamienić nazwy i dane na przykładowe i sprawdzić zasady firmy","wkleić całą umowę z danymi","wysłać umowę na prywatny mail i stamtąd do czatu","poprosić klienta o hasło do jego konta"] },
        { kind: 'tf', q: "Odpowiedzialność za decyzję podjętą na podstawie odpowiedzi AI ma osoba, która z niej korzysta.", explain: "AI to narzędzie. Za to, co z nim zrobisz, odpowiadasz Ty." }, // PRAWDA
        { kind: 'fill', q: "Zamiast prawdziwego nazwiska klienta w czacie piszesz np. „___ A”.", options: ["Klient","Hasło","PESEL","Login"], explain: "Dane zastępcze chronią prawdziwe osoby i firmy." },
      ],
    },
  },
} satisfies UnitTr
