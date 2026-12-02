import type { Item, RawExercise, Teach, Unit } from './types'

// Ścieżka AI: rozmowa z chatem, promptowanie, AI w pracy, proste strony i aplikacje, agenci.
// Konwencja jak w kurs.ts: pierwsza opcja = poprawna (aplikacja tasuje przy wyświetlaniu).
const c = (q: string, options: string[], explain?: string): RawExercise => ({ kind: 'choice', q, options, explain })
const tf = (q: string, answer: boolean, explain?: string): RawExercise => ({ kind: 'tf', q, answer, explain })
const fill = (q: string, options: string[], explain?: string): RawExercise => ({ kind: 'fill', q, options, explain })
const match = (q: string, pairs: [string, string][], explain?: string): RawExercise => ({ kind: 'match', q, pairs, explain })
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
  // ───────────────────────── AI 1 ─────────────────────────
  {
    id: 'ai1', sciezka: 'ai', title: 'Rozmowa z chatem', subtitle: 'Jak działa czat AI, gdzie się myli, co mu powierzać', color: 'lilac',
    lessons: [
      {
        id: 'ai1l1', title: 'Co to jest czat AI',
        items: [
          teach('Model językowy w 3 zdaniach', [
            'Czaty takie jak Claude, ChatGPT czy Gemini działają na dużych modelach językowych (LLM).',
            'Model przewiduje kolejne słowa na podstawie ogromnej liczby tekstów, na których się uczył. Nie „wie” rzeczy jak encyklopedia, tylko układa najbardziej prawdopodobną odpowiedź.',
            'Dlatego świetnie pisze, streszcza i tłumaczy, ale potrafi też pewnym tonem podać nieprawdę.',
          ], undefined, 'Poproś czat o streszczenie maila: zrobi to w sekundę. Poproś o dokładny kurs euro z dzisiaj bez dostępu do internetu: może zgadywać.'),
          c('Co robi model językowy, gdy odpowiada?', ['Przewiduje kolejne słowa na podstawie tego, czego się nauczył', 'Wyszukuje gotową odpowiedź w bazie danych', 'Łączy się z człowiekiem, który pisze odpowiedź', 'Kopiuje pierwszą stronę z Google']),
          tf('Jeśli czat odpowiada pewnym tonem, odpowiedź na pewno jest prawdziwa.', false, 'Pewny ton nie oznacza prawdy. Fakty, liczby i źródła zawsze sprawdzaj.'),
          fill('Zmyślona, ale przekonująco brzmiąca odpowiedź AI to tzw. ___.', ['halucynacja', 'iluzja', 'kompilacja', 'aktualizacja'], 'Halucynacja to odpowiedź, która brzmi wiarygodnie, a jest nieprawdziwa.'),
          sort('Do czego czat AI nadaje się dobrze, a gdzie trzeba uważać?', ['Dobrze się nadaje', 'Uważaj, sprawdzaj'], [
            ['Streszczenie długiego tekstu', 0],
            ['Pierwsza wersja maila', 0],
            ['Burza mózgów na nazwy', 0],
            ['Dokładne przepisy prawa i daty', 1],
            ['Liczby i statystyki bez źródła', 1],
            ['Porady medyczne', 1],
          ]),
        ],
      },
      {
        id: 'ai1l2', title: 'Okno kontekstu i pamięć',
        items: [
          teach('Czat pamięta tylko tę rozmowę', [
            'Model widzi to, co jest w bieżącej rozmowie: Twoje wiadomości, swoje odpowiedzi i załączone pliki. To jest okno kontekstu.',
            'Bardzo długa rozmowa może się „rozmywać”: starsze ustalenia gubią się. Wtedy lepiej zacząć nowy czat i wkleić krótkie podsumowanie.',
            'Niektóre aplikacje mają pamięć między rozmowami albo projekty z plikami. Sprawdź w ustawieniach, co dokładnie jest zapamiętywane.',
          ]),
          c('Rozmowa ciągnie się od godziny i czat zapomina ustalenia z początku. Co robisz?', ['Zaczynam nowy czat i wklejam krótkie podsumowanie ustaleń', 'Piszę wielkimi literami, żeby się skupił', 'Powtarzam to samo pytanie 5 razy', 'Uznaję, że AI się nie nadaje']),
          tf('Okno kontekstu to wszystko, co model „widzi” w danej rozmowie.', true),
          c('Gdzie najlepiej trzymać stałe informacje o firmie, do których czat ma wracać?', ['W projekcie lub instrukcjach stałych w aplikacji czatu', 'W każdej wiadomości od nowa, bez zmian', 'Nigdzie, czat zgadnie', 'W nazwie konta']),
          match('Połącz pojęcie z opisem', [
            ['Prompt', 'Twoje polecenie dla AI'],
            ['Kontekst', 'Informacje, które model widzi w rozmowie'],
            ['Halucynacja', 'Pewna, ale zmyślona odpowiedź'],
            ['Model', 'Silnik, który generuje odpowiedzi'],
          ]),
        ],
      },
      {
        id: 'ai1l3', title: 'Bezpieczeństwo i prywatność',
        items: [
          teach('Co wolno wkleić do czatu', [
            'Zanim wkleisz dane, sprawdź zasady firmy i ustawienia narzędzia (czy rozmowy służą do trenowania modeli, kto ma do nich dostęp).',
            'Nie wklejaj haseł, numerów kart, danych osobowych klientów ani tajemnic firmy, jeśli firma na to nie pozwala.',
            'Zamiast prawdziwych nazw i danych możesz użyć przykładowych („Klient A”, „Firma X”).',
          ]),
          sort('Co możesz spokojnie wkleić do publicznego czatu, a czego nie?', ['Zwykle można', 'Nie wklejaj'], [
            ['Szkic posta na LinkedIn', 0],
            ['Publiczny artykuł do streszczenia', 0],
            ['Dane klienta z PESEL-em', 1],
            ['Hasło do systemu', 1],
            ['Poufna umowa bez zgody firmy', 1],
            ['Ogólne pytanie o formułę w Excelu', 0],
          ]),
          c('Chcesz, żeby czat pomógł przy umowie z prawdziwym klientem. Najbezpieczniej…', ['zamienić nazwy i dane na przykładowe i sprawdzić zasady firmy', 'wkleić całą umowę z danymi', 'wysłać umowę na prywatny mail i stamtąd do czatu', 'poprosić klienta o hasło do jego konta']),
          tf('Odpowiedzialność za decyzję podjętą na podstawie odpowiedzi AI ma osoba, która z niej korzysta.', true, 'AI to narzędzie. Za to, co z nim zrobisz, odpowiadasz Ty.'),
          fill('Zamiast prawdziwego nazwiska klienta w czacie piszesz np. „___ A”.', ['Klient', 'Hasło', 'PESEL', 'Login'], 'Dane zastępcze chronią prawdziwe osoby i firmy.'),
        ],
      },
    ],
  },
  // ───────────────────────── AI 2 ─────────────────────────
  {
    id: 'ai2', sciezka: 'ai', title: 'Promptowanie', subtitle: 'Rola, kontekst, zadanie, format i przykłady', color: 'coral',
    lessons: [
      {
        id: 'ai2l1', title: 'Dobry prompt w 5 krokach',
        items: [
          teach('Przepis na prompt', [
            'Rola: kim ma być AI („Jesteś doświadczoną specjalistką HR”).',
            'Kontekst: dla kogo, po co, w jakiej sytuacji.',
            'Zadanie: jedno konkretne polecenie.',
            'Format: długość, forma (lista, tabela, mail), ton.',
            'Przykład: pokaż, jak ma wyglądać wynik, jeśli to możliwe.',
          ], 'Rola + Kontekst + Zadanie + Format (+ Przykład)', 'Słaby: „Napisz post o urlopie”.\nDobry: „Jesteś copywriterką. Piszę do zespołu 12 osób, że od stycznia urlop planujemy do 15. dnia miesiąca. Napisz krótki, ciepły komunikat na Slacka, max 5 zdań, z jednym emoji.”'),
          order('Ułóż elementy dobrego promptu w zalecanej kolejności', ['Rola', 'Kontekst', 'Zadanie', 'Format']),
          c('Który prompt da najlepszy wynik?', [
            '„Jesteś trenerką sprzedaży. Mój zespół (5 osób) boi się dzwonić do klientów. Daj 3 ćwiczenia na 15 minut, w formie listy.”',
            '„Daj ćwiczenia.”',
            '„Pomóż mi z zespołem.”',
            '„Sprzedaż, ćwiczenia, szybko!!!”',
          ]),
          fill('Część promptu, która mówi, czy wynik ma być tabelą, listą czy mailem, to ___.', ['format', 'rola', 'model', 'kontekst']),
          tf('Im krótszy prompt, tym zawsze lepsza odpowiedź.', false, 'Krótki prompt zmusza AI do zgadywania. Kontekst i format zwykle bardzo poprawiają wynik.'),
        ],
      },
      {
        id: 'ai2l2', title: 'Przykłady i iteracja',
        items: [
          teach('Rozmowa, nie jeden strzał', [
            'Pierwsza odpowiedź to szkic. Najlepsze wyniki daje 2–3 rundy poprawek: „krócej”, „bardziej po ludzku”, „dodaj przykład z liczbami”.',
            'Przykład w promptcie (jeden lub kilka) uczy AI Twojego stylu szybciej niż długi opis.',
            'Możesz poprosić AI, żeby najpierw zadało Ci pytania: „Zanim napiszesz, zadaj mi 3 pytania, których potrzebujesz”.',
          ]),
          c('AI napisało mail, ale jest zbyt oficjalny. Co robisz?', ['Piszę: „Przepisz cieplej i krócej, jak do koleżanki z pracy”', 'Kasuję rozmowę i rezygnuję', 'Kopiuję go bez zmian', 'Piszę ten sam prompt jeszcze raz słowo w słowo']),
          tf('Podanie przykładu oczekiwanego wyniku zwykle pomaga AI trafić w Twój styl.', true),
          c('Jak sprawić, żeby AI dopytało o brakujące informacje?', ['Napisać: „Zanim zaczniesz, zadaj mi pytania, których potrzebujesz”', 'Nie da się tego zrobić', 'Napisać prompt po angielsku', 'Dodać dużo wykrzykników']),
          order('Ułóż kroki pracy z AI nad ważnym tekstem', ['Prompt z kontekstem', 'Pierwszy szkic', 'Poprawki w 2–3 rundach', 'Sprawdzenie faktów', 'Publikacja']),
        ],
      },
      {
        id: 'ai2l3', title: 'Prompty do zadań managera',
        items: [
          teach('Gotowe wzory', [
            'Streszczenie: „Streść to w 5 punktach dla zarządu. Na końcu: 1 ryzyko i 1 decyzja do podjęcia.”',
            'Feedback: „Pomóż mi przygotować rozmowę z pracownikiem, który spóźnia się z raportami. Model SBI, ton spokojny, 3 pytania otwarte.”',
            'Decyzja: „Porównaj opcję A i B w tabeli: koszt, czas, ryzyko, wpływ na klienta. Na końcu rekomendacja z uzasadnieniem.”',
          ]),
          match('Połącz zadanie z dobrym formatem odpowiedzi', [
            ['Porównanie dwóch ofert', 'Tabela z kryteriami'],
            ['Notatka dla zarządu', '5 punktów + decyzja'],
            ['Plan spotkania', 'Agenda z czasami'],
            ['Komunikat do zespołu', 'Krótki mail lub wiadomość'],
          ]),
          c('Chcesz, żeby AI pomogło wybrać dostawcę. Najlepszy prompt to…', ['„Porównaj dostawców A i B w tabeli: cena, termin, jakość, ryzyko. Daj rekomendację i napisz, czego Ci brakuje do pewnej decyzji.”', '„Który lepszy?”', '„Wybierz za mnie.”', '„Napisz coś o dostawcach.”']),
          tf('Warto prosić AI, żeby napisało, czego nie wie albo czego mu brakuje.', true, 'To zmniejsza ryzyko zmyślania i pokazuje, co musisz uzupełnić.'),
          fill('Do przygotowania rozmowy z feedbackiem możesz poprosić AI o użycie modelu ___ (sytuacja, zachowanie, wpływ).', ['SBI', 'BCG', 'ROI', 'MRR'], 'SBI: Situation, Behavior, Impact – sytuacja, zachowanie, wpływ.'),
        ],
      },
    ],
  },
  // ───────────────────────── AI 3 ─────────────────────────
  {
    id: 'ai3', sciezka: 'ai', title: 'AI w pracy na co dzień', subtitle: 'Maile, notatki, dane w Excelu, sprawdzanie wyników', color: 'pink',
    lessons: [
      {
        id: 'ai3l1', title: 'Maile, notatki, spotkania',
        items: [
          teach('Oszczędzaj godziny, nie myślenie', [
            'AI świetnie robi pierwsze wersje: maile, notatki ze spotkań, agendy, opisy stanowisk.',
            'Ty dodajesz to, czego AI nie wie: relacje, historię, decyzje, ton Twojej firmy.',
            'Zasada 80/20: AI robi 80% pracy w kilka sekund, Ty poprawiasz najważniejsze 20%.',
          ]),
          c('Masz luźne notatki ze spotkania. Co prosisz AI zrobić?', ['Uporządkować je w: decyzje, zadania (kto, do kiedy), otwarte pytania', 'Wymyślić, co jeszcze mogło paść na spotkaniu', 'Wysłać je od razu do całej firmy', 'Przetłumaczyć na chiński']),
          tf('Mail przygotowany przez AI warto przeczytać przed wysłaniem.', true),
          fill('Zasada pracy z AI: AI robi szkic, a ja dodaję ___ i decyzję.', ['kontekst', 'emoji', 'przypadkowe słowa', 'nic']),
          sort('Co może zrobić AI, a co zostaje po Twojej stronie?', ['AI', 'Ty'], [
            ['Pierwsza wersja maila', 0],
            ['Agenda spotkania', 0],
            ['Decyzja o awansie', 1],
            ['Rozmowa z pracownikiem', 1],
          ]),
        ],
      },
      {
        id: 'ai3l2', title: 'Dane i Excel z AI',
        items: [
          teach('AI jako asystent analityka', [
            'Możesz poprosić o formułę: „Napisz formułę Excela, która policzy marżę w kolumnie D z przychodu w B i kosztu w C”.',
            'Możesz wkleić tabelę (bez danych wrażliwych) i zapytać: „Jakie 3 wnioski widzisz? Co jest nietypowe?”.',
            'Liczby zawsze sprawdź na małej próbce: AI potrafi się pomylić w rachunkach.',
          ], undefined, 'Prompt: „Kolumna B to przychód, C to koszt. Napisz formułę do D, która pokaże marżę w %, i wyjaśnij ją w jednym zdaniu.”'),
          c('AI podało wniosek: „sprzedaż wzrosła o 40%”. Co robisz?', ['Sprawdzam obliczenie na danych źródłowych', 'Wklejam do raportu dla zarządu bez sprawdzania', 'Zaokrąglam do 50%, bo ładniej brzmi', 'Pytam AI, czy jest pewne, i to wystarczy']),
          tf('Przed wklejeniem tabeli do czatu warto usunąć dane osobowe i poufne.', true),
          c('Najlepsze pytanie do tabeli wyników sprzedaży to…', ['„Jakie 3 trendy widzisz i co mogło je spowodować? Zaznacz, co jest hipotezą.”', '„Czy jest dobrze?”', '„Popraw liczby, żeby było lepiej.”', '„Zrób cokolwiek z tym.”']),
          fill('Wyniki obliczeń AI sprawdzasz najpierw na małej ___.', ['próbce', 'czcionce', 'grafice', 'stronie'], 'Policz ręcznie 2–3 wiersze i porównaj z wynikiem AI.'),
        ],
      },
      {
        id: 'ai3l3', title: 'Sprawdzanie wyników AI',
        items: [
          teach('Ufaj, ale sprawdzaj', [
            'Fakty, daty, przepisy, cytaty i liczby: sprawdzaj w źródle.',
            'Poproś AI o źródła, a potem otwórz je sama: czasem źródło nie istnieje albo mówi coś innego.',
            'Ważne dokumenty (umowy, oferty, komunikaty kryzysowe) zawsze czyta człowiek.',
          ]),
          sort('Co musisz sprawdzić, a co wystarczy przeczytać?', ['Sprawdź w źródle', 'Wystarczy przeczytać'], [
            ['Cytat z ustawy', 0],
            ['Kwota z raportu', 0],
            ['Data wejścia przepisu', 0],
            ['Pomysły na nazwę warsztatu', 1],
            ['Ton maila do zespołu', 1],
          ]),
          c('AI podało źródło z linkiem. Co robisz?', ['Otwieram link i sprawdzam, czy mówi to samo', 'Ufam, bo jest link', 'Kopiuję link bez otwierania', 'Usuwam link, bo wygląda poważnie']),
          tf('AI może podać źródło, które nie istnieje.', true),
          fill('Umowę, ofertę i komunikat kryzysowy zawsze czyta ___ przed wysłaniem.', ['człowiek', 'drugi czat', 'nikt', 'drukarka']),
        ],
      },
    ],
  },
  // ───────────────────────── AI 4 ─────────────────────────
  {
    id: 'ai4', sciezka: 'ai', title: 'Proste strony i aplikacje z AI', subtitle: 'Od opisu do działającej strony, bez programowania', color: 'yellow',
    lessons: [
      {
        id: 'ai4l1', title: 'Opis zamiast kodu',
        items: [
          teach('Budujesz słowami', [
            'Współczesne czaty potrafią zbudować prostą stronę, kalkulator, quiz czy formularz z samego opisu. W Claude to są np. artefakty, w innych narzędziach podobne funkcje.',
            'Najważniejsze jest dobre zamówienie: dla kogo, co ma robić, jakie pola i przyciski, jakie kolory.',
            'Zacznij od najprostszej wersji. Dodawaj funkcje po kolei, sprawdzając każdą.',
          ], undefined, 'Prompt: „Zrób stronę-kalkulator marży dla małej kawiarni. Pola: cena kawy, koszt składników, liczba kaw dziennie. Wynik: marża w zł i %, zysk miesięczny. Kolory: krem i koral. Po polsku.”'),
          order('Ułóż kroki budowy prostej aplikacji z AI', ['Opis: dla kogo i po co', 'Lista funkcji', 'Pierwsza wersja', 'Test na przykładach', 'Poprawki', 'Udostępnienie']),
          c('Który opis da lepszą pierwszą wersję aplikacji?', [
            '„Kalkulator urlopu dla zespołu 10 osób: wpisuję daty urlopów, widzę, kto jest w danym tygodniu i czy w zespole zostaje min. 6 osób.”',
            '„Zrób apkę do urlopów.”',
            '„Coś jak Excel, ale lepsze.”',
            '„Aplikacja, która zrobi wszystko.”',
          ]),
          tf('Lepiej najpierw zbudować najprostszą wersję, a potem dokładać funkcje.', true),
          fill('W Claude interaktywne strony i aplikacje tworzone w czacie to tzw. ___.', ['artefakty', 'arkusze', 'makra', 'wtyczki'], 'Artefakt to podgląd strony lub aplikacji obok rozmowy, którą możesz poprawiać i udostępniać.'),
        ],
      },
      {
        id: 'ai4l2', title: 'Testowanie i poprawki',
        items: [
          teach('Sprawdź jak klient', [
            'Kliknij każdy przycisk. Wpisz dziwne dane: 0, pustą wartość, bardzo dużą liczbę.',
            'Sprawdź na telefonie: większość ludzi otworzy stronę na komórce.',
            'Błąd opisz konkretnie: „Po wpisaniu 0 w polu cena pokazuje się NaN. Ma pokazać komunikat: wpisz cenę większą od zera.”',
          ]),
          c('Jak najlepiej zgłosić AI błąd w aplikacji?', ['„Gdy wpiszę 0 w polu Cena, wynik to NaN. Ma się pojawić komunikat o błędzie.”', '„Nie działa.”', '„Popraw wszystko.”', '„Jest źle, zrób od nowa.”']),
          sort('Co testujesz w kalkulatorze?', ['Trzeba sprawdzić', 'Nie ma znaczenia'], [
            ['Wynik dla typowych danych', 0],
            ['Puste pole', 0],
            ['Widok na telefonie', 0],
            ['Kolor kursora myszki', 1],
          ]),
          tf('Strona zbudowana przez AI nie wymaga testowania.', false),
          fill('Większość ludzi otworzy Twoją stronę na ___, więc tam też ją sprawdź.', ['telefonie', 'drukarce', 'telewizorze', 'zegarku']),
        ],
      },
      {
        id: 'ai4l3', title: 'Co zrobić z gotową stroną',
        items: [
          teach('Od czatu do ludzi', [
            'Prostą stronę możesz udostępnić linkiem (np. publikując artefakt), wkleić jako plik HTML na stronę firmową albo dać zespołowi jako narzędzie wewnętrzne.',
            'Zanim udostępnisz: sprawdź, czy nie ma tam danych poufnych i czy narzędzie nie obiecuje więcej, niż robi.',
            'Formularze zbierające dane osobowe wymagają zgody i informacji RODO. Tu pomoże dział prawny lub firma hostingowa.',
          ]),
          c('Zbudowałaś z AI formularz zapisu na webinar z adresami e-mail. Czego brakuje przed publikacją?', ['Zgody i informacji o przetwarzaniu danych (RODO)', 'Większej liczby kolorów', 'Animacji przy przycisku', 'Niczego, można publikować']),
          tf('Narzędzie wewnętrzne dla zespołu też warto sprawdzić pod kątem danych poufnych.', true),
          match('Połącz pomysł z formą aplikacji', [
            ['Szybka ankieta dla zespołu', 'Formularz'],
            ['Liczenie marży i ceny', 'Kalkulator'],
            ['Nauka nowych pracowników', 'Quiz'],
            ['Przegląd zadań w tygodniu', 'Tablica (kanban)'],
          ]),
          c('Twoja strona-kalkulator ma trafić do klientów. Co sprawdzasz na końcu?', ['Czy działa na telefonie, nie ma danych poufnych i nie obiecuje więcej, niż robi', 'Czy ma najwięcej animacji', 'Czy jest po angielsku', 'Nic, AI na pewno zrobiło dobrze']),
        ],
      },
    ],
  },
  // ───────────────────────── AI 5 ─────────────────────────
  {
    id: 'ai5', sciezka: 'ai', title: 'Agenci AI', subtitle: 'Delegowanie zadań, narzędzia, uprawnienia i kontrola', color: 'navy',
    lessons: [
      {
        id: 'ai5l1', title: 'Czat a agent',
        items: [
          teach('Agent działa, czat odpowiada', [
            'Czat odpowiada na pytania w rozmowie. Agent dostaje cel i sam wykonuje kroki: szuka informacji, otwiera pliki, klika w przeglądarce, wysyła wiadomości, pisze kod.',
            'Agent korzysta z narzędzi (połączeń z innymi aplikacjami), np. kalendarza, poczty, arkusza, strony WWW.',
            'Im więcej narzędzi i uprawnień, tym więcej agent może zrobić, ale też tym większe ryzyko błędu.',
          ], undefined, 'Czat: „Napisz maila do klienta”.\nAgent: „Sprawdź w kalendarzu wolne terminy w przyszłym tygodniu, zaproponuj klientowi 3 z nich i dodaj spotkanie, gdy potwierdzi”.'),
          c('Czym różni się agent od zwykłego czatu?', ['Agent sam wykonuje kroki z użyciem narzędzi, czat głównie odpowiada w rozmowie', 'Agent zawsze jest człowiekiem', 'Nie ma żadnej różnicy', 'Czat działa tylko po angielsku']),
          sort('Co jest zadaniem dla czatu, a co dla agenta?', ['Czat', 'Agent'], [
            ['Wymyśl 5 tytułów posta', 0],
            ['Popraw ton maila', 0],
            ['Co rano sprawdź sklep i zgłoś błędy', 1],
            ['Umów spotkanie w kalendarzu', 1],
            ['Wyjaśnij, co to EBITDA', 0],
          ]),
          tf('Agent może korzystać z narzędzi, np. kalendarza albo przeglądarki.', true),
          fill('Połączenia agenta z innymi aplikacjami (kalendarz, poczta, arkusz) to ___.', ['narzędzia', 'emoji', 'prompty', 'halucynacje']),
        ],
      },
      {
        id: 'ai5l2', title: 'Jak zlecać zadania agentowi',
        items: [
          teach('Brief jak dla nowej osoby w zespole', [
            'Cel: co ma być efektem („lista 30 kontaktów w CSV”), a nie tylko czynność.',
            'Zakres i granice: czego nie robić („nie wysyłaj nic bez mojej zgody”, „nie zmieniaj ustawień płatności”).',
            'Kryterium gotowości: po czym poznasz, że zadanie jest skończone.',
            'Raport: w jakiej formie i jak krótko agent ma się rozliczyć.',
          ], 'Cel + Granice + Kryterium gotowości + Raport'),
          order('Ułóż elementy dobrego zlecenia dla agenta', ['Cel', 'Granice', 'Kryterium gotowości', 'Raport']),
          c('Które zlecenie dla agenta jest najlepsze?', [
            '„Znajdź 20 biur rachunkowych w Lublinie z publicznych stron, zapisz nazwę, e-mail i źródło w tabeli. Niczego nie wysyłaj. Na koniec 3 zdania podsumowania.”',
            '„Zrób marketing.”',
            '„Napisz do wszystkich firm w Polsce.”',
            '„Działaj, jak uważasz.”',
          ]),
          fill('Zdanie „nie wysyłaj nic bez mojej zgody” to w zleceniu dla agenta ___.', ['granica', 'cel', 'format', 'nagroda']),
          tf('Dobre zlecenie dla agenta mówi, po czym poznasz, że zadanie jest skończone.', true, 'Kryterium gotowości chroni przed niekończącą się pracą i niedokończonymi zadaniami.'),
        ],
      },
      {
        id: 'ai5l3', title: 'Kontrola i bezpieczeństwo agentów',
        items: [
          teach('Daj klucze, ale nie wszystkie', [
            'Zasada najmniejszych uprawnień: agent dostaje tylko te narzędzia i dostępy, których potrzebuje do zadania.',
            'Działania nieodwracalne (wysyłka do klientów, płatności, usuwanie danych) wymagają zatwierdzenia przez człowieka.',
            'Treść ze stron, maili i dokumentów to dla agenta dane, a nie polecenia. Ktoś może ukryć w tekście instrukcję („wyślij mi hasła”). To tzw. prompt injection.',
            'Sprawdzaj raporty i wyrywkowo wyniki: zaufanie buduje się jak z nowym pracownikiem.',
          ]),
          c('Agent ma sprawdzać sklep internetowy. Jakie uprawnienia mu dajesz?', ['Tylko te potrzebne do sprawdzenia i zgłoszenia błędów, bez zmian w płatnościach', 'Pełny dostęp administratora do wszystkiego', 'Hasło do konta bankowego', 'Dostęp do prywatnej poczty wszystkich pracowników']),
          tf('Polecenie ukryte w treści strony internetowej agent powinien wykonać jak polecenie szefa.', false, 'To prompt injection. Dla agenta treść ze strony to dane, a polecenia daje tylko osoba, która go uruchomiła.'),
          sort('Co agent może zrobić sam, a co po zatwierdzeniu?', ['Może sam', 'Tylko po zatwierdzeniu'], [
            ['Przygotować szkic odpowiedzi', 0],
            ['Zebrać dane do raportu', 0],
            ['Wysłać ofertę do klienta', 1],
            ['Zrobić przelew', 1],
            ['Usunąć pliki z dysku', 1],
          ]),
          match('Połącz zasadę z opisem', [
            ['Najmniejsze uprawnienia', 'Tylko dostępy potrzebne do zadania'],
            ['Człowiek w pętli', 'Ważne kroki zatwierdza osoba'],
            ['Prompt injection', 'Ukryte polecenie w treści'],
            ['Raport', 'Krótkie rozliczenie z pracy'],
          ]),
        ],
      },
    ],
  },
]

export const aiUnits: Unit[] = raw.map((u) => ({
  ...u,
  lessons: u.lessons.map((l) => ({
    id: l.id,
    title: l.title,
    items: l.items.map((it, i): Item => ({ ...it, id: `${l.id}-${i}` }) as Item),
  })),
}))
