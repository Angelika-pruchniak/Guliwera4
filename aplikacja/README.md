# Akademia Guliwera

Aplikacja (PWA) do nauki języka biznesu dla młodych managerów. Autorskie lekcje Guliwera 4.
Krótkie codzienne lekcje na „Trasie Wafla” (etapy i przystanki z pieczątkami), seria dni (łapki), XP, poziomy, monety, paczki od Wafla, odznaki i powtórki. Bez serc: błędne pytanie wraca na koniec lekcji.
Maskotka: **Wafel**, owczarek australijski Guliwera 4 (blue merle, koralowa bandana „G4”). Źródło: `brand/wafel-g4/`.

## Zasada (decyzja Angeliki z 2.12.2026)
Akademia ma własny wygląd i mechanikę Guliwera 4 (Trasa Wafla, łapki, paczki, pieczątki, bez serc).
Nie kopiujemy wyglądu ani rozwiązań innych aplikacji do nauki (np. Duolingo): bez zygzakowatej ścieżki z kółkami, serc, skrzyń, lig i zielonej sowy.
Ścieżki nauki: Biznes (8 etapów) i AI (5 etapów: czat, promptowanie, AI w pracy, proste strony i aplikacje, agenci); w każdej etapy 1–2 za darmo.

## Uruchomienie
```bash
npm install
npm run dev      # podgląd na żywo
npm test         # testy treści i logiki gry
npm run build    # wersja produkcyjna w dist/ (statyczne pliki, dowolny hosting)
```

## Gdzie co jest
- `src/content/kurs.ts`: **cała treść kursu** (8 działów, 24 lekcje). W pytaniach `c(...)` i `fill(...)` pierwsza opcja jest poprawna, a aplikacja tasuje kolejność.
- `src/store.ts`: zasady gry: XP, poziomy, seria, monety, odznaki, powtórki (1/3/7/14/30 dni).
- `src/fx.ts`: dźwięki (syntezowane w przeglądarce, bez plików) i wibracje.
- `src/components/Wafel.tsx`: maskotka (7 min: happy, cheer, sad = zmartwiony przy błędzie, think, wave, sleep = drzemka po 2 min bezczynności, wait = czeka po 45 s bezczynności lub 2+ dniach przerwy); grafiki `public/wafel/*.webp` z `brand/wafel-g4/pozy/`.
- `src/screens/`: ekrany (powitanie, test poziomujący, ścieżka, lekcja, wynik, powtórki, profil).

## Języki (PL, EN, LV)
- Interfejs: `src/i18n/` (pl.ts – źródło, en.ts, lv.ts). Język z przeglądarki, przełącznik na powitaniu i w Profilu, rezerwa EN → PL.
- Lekcje: polskie źródło w `kurs.ts`, `ai.ts`, `erasmus.ts`; tłumaczenia w `src/content/en/`, `src/content/lv/` (ten sam układ, test pilnuje zgodności).
- Nazwa po angielsku: Guliwera Academy. Łotewski to szkic („melnraksts”) do weryfikacji: `tlumaczenia/lv-weryfikacja.csv` (`npm run arkusz`) i `tlumaczenia/LV-REVIEW-NOTES.md`.

## Erasmus+ i otwarty dostęp
- Ścieżka „Erasmus+ demo” (`erasmus.ts`): 3 lekcje prototypowe, zawsze bezpłatne (`otwarte: true`), poza rabatem i certyfikatem.
- `npm run eksport`: lekcje otwarte do `eksport/` (Markdown + HTML do druku, CC BY-NC-SA 4.0). Płatne lekcje nie są eksportowane.
- Informacja o finansowaniu UE: domyślnie wyłączona (`src/config.ts`); włączać dopiero po przyznaniu grantu: `VITE_FINANSOWANIE_UE=1`.

## Dostępność
WCAG 2.1 AA: kontrast (nigdy biały tekst na koralu; `--coral-text` dla koralowego tekstu), widoczny fokus, obsługa klawiaturą,
etykiety dla czytników, `lang` dokumentu zgodny z językiem, offline po pierwszej wizycie (`public/sw.js`). Audyt: axe-core (devDependency).

## Typy ćwiczeń
wybór (`c`), prawda/fałsz (`tf`), luka (`fill`), pary (`match`), kolejność (`order`), szuflady (`sort`).
