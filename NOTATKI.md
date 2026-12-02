> **Od 29.11.2026 obowiązuje WYŁĄCZNIE plan z pliku `STRATEGIA-30-DNI.md`.** Wszystko, czego tam nie ma, jest wstrzymane.

# Guliwera 4: notatki z prac nad stroną guliwera4.pl

Właścicielka: **Angelika Pruchniak-Gąszczyk** (Guliwera 4, ul. Guliwera 4, Lublin, NIP 9462713420)
LinkedIn firmy: https://www.linkedin.com/company/guliwera-4/
E-mail na stronie: kontakt@guliwera4.pl

## Marka (paleta v3 „liliputy”)
- Kolory: krem #FFF6EE, koral #FF6B3D, koral ciemny #E8512A, róż #F4799F, róż jasny #FFD9E4,
  liliowy #B9A5E3, liliowy jasny #EDE5FB, żółty #FFC84A, żółty jasny #FFEFC7, brzoskwinia #FFD8C2,
  atrament #3A2340, atrament 60% #7A6580, granat #1E2A4A.
- Fonty: Fraunces (nagłówki), DM Sans (tekst), Caveat (odręczne wstawki).
- Hasło: „strategia, produkty cyfrowe i dobry humor”.
- Logo i favicon: folder `logo/` (ikona-512.png, logo-poziome.png, mark.svg, avatar i baner LinkedIn).
- Zdjęcie: `zdjecia/angelika-portret.jpg`. Tylko kadr i wyostrzenie, bez zmiany rysów twarzy (wyraźna prośba).

## Maskotka: Wafel (zasada obowiązująca wszystkie czaty)
- Maskotka **Wafel** (od 22.11.2026): realistyczny owczarek australijski blue merle z koralową bandaną „G4”. Pliki: `brand/wafel-g4/` (pozy, ikona, animowany `G4-pomagier.html`, na stronie `/g4/G4-pomagier.html`). Stary wektorowy Wafel: `brand/archiwum/` (nie używać).
- **Lilek jest wycofany (decyzja Angeliki, 16.11.2026).** Nie używać go w żadnych materiałach. Tam, gdzie był,
  zamienić na Wafla (mapa nastrojów: happy→siedzi, cheer→radosc, sad→smutny, think→mysli, wave→macha, sleep→spi).
- Gałęzie, które jeszcze mają Lilka: przy najbliższej pracy zrebazować na `main` i podmienić (`Lilek.tsx` już nie istnieje,
  import: `import { Wafel, Speech } from './components/Wafel'`).

## Strona (WordPress + Jetpack, site ID 258438467)
- Strony: 10 Strona główna, 32 Usługi, 6 O mnie, 52 Lokalizacja, 60 Kontakt (formularz Jetpack), 74 Materiały.
  Treść to bloki `wp:html` z szablonem `elementor_canvas` (bez Elementora, żeby uniknąć starego cache).
- WooCommerce: 62 Sklep (przekierowuje na /materialy/), 63 Koszyk, 64 Zamówienie (/zamowienie/), 65 Moje konto.
- Produkty „Kierunek Zysk” (cyfrowe, każdy tylko raz w koszyku):
  - 67 Pakiet (297 zł, ZIP)
  - 68 Przewodnik (147 zł)
  - 69 Strategia na 1 stronie (39 zł)
  - 70 Planer 90 dni (59 zł)
  - 71 Skrypty (79 zł)
  - 72 Audyt (59 zł)
  - 73 Dziennik decyzji (49 zł)
  - Link zakupu: `/zamowienie/?add-to-cart=ID`.

## Wtyczki własne (aktywne, zostawić)
- `guliwera-favicon`: ikona strony (media 96).
- `guliwera-gtm`: Google Tag Manager GTM-5JKVC955 + zdarzenia e-commerce GA4 (view_item, add_to_cart, begin_checkout, purchase).
- `guliwera-sklep-styl` (kod w `wtyczki/`):
  - produkty, koszyk, zamówienie i konto w wyglądzie strony;
  - Polska, ceny w formacie „39,00 zł”;
  - zamówienie bez adresu;
  - PDF tylko raz w koszyku.
- Instalacja wtyczek: ZIP z GitHub raw tego repozytorium (adres z hashem commita), bo bezpośredni upload jest blokowany.

## SEO
- Wtyczka `guliwera-seo` (dane strukturalne, FAQ, llms.txt, robots dla AI, pola Yoast przez API). Plan i zadania: `SEO.md`.

## Poczta ze strony
- Hosting, domena i poczta: nazwa.pl (serwer IP 85.128.212.180, MX = guliwera4.pl, SPF „mx a”).
- Wygląd i treść maili systemowych: wtyczka `guliwera-maile` (opis w `wtyczki/guliwera-maile/MAILE.md`).
- Wysyłka maili z WordPressa: wtyczka WP Mail SMTP, nadawca kontakt@guliwera4.pl („Force From”). Hasło jest tylko w panelu WordPressa.

## Do zrobienia
- [ ] Angelika: połączyć konto Stripe (WooCommerce → Ustawienia → Płatności → Stripe) i włączyć Kartę, BLIK, Przelewy24. Potem zakup testowy.
- [ ] Angelika: w Tag Managerze dodać „Tag Google” z identyfikatorem GA4 (G-…) i opublikować kontener.
- Repozytorium: github.com/Angelika-pruchniak/guliwera4 (publiczne: tylko kod, logo, notatki; bez płatnych PDF-ów i bez danych firm trzecich).
- [ ] Opcjonalnie:
  - polityka prywatności i regulamin sklepu (strona 3 i 66 to szkice);
  - usunąć duplikat strony 28;
  - okładki produktów jako obrazki w koszyku;
  - PDF „budżet marketingowy”.

## Aplikacja Akademia Guliwera (gałąź `claude/aplikacja-lekcje`)
- Kod: `aplikacja/` (React + Vite, PWA). Treść lekcji: `aplikacja/src/content/kurs.ts`. Maskotka: Wafel (`aplikacja/src/components/Wafel.tsx`).
- Na stronie: wtyczka `guliwera-akademia` (wersja 1.5, aktywna) serwuje aplikację pod https://guliwera4.pl/akademia/.
  - Akademia tylko dla zalogowanych (Moje konto: logowanie i rejestracja, rejestrację wymusza wtyczka; logowanie Google przez wtyczkę Nextend Social Login, do skonfigurowania).
  - Wyróżniony przycisk „🎓 Akademia · nowość” w menu każdej podstrony (dodaje go wtyczka).
  - Rabaty na PDF-y za regularną naukę: zasady w `aplikacja/RABATY.md`.
  - Zgoda na maile z aplikacji: meta użytkownika `gk_ak_zgoda` (data zgody), do mailingu.
  - 1.5 (23.11.2026): bez serc (błąd nie blokuje lekcji; wcześniej po 5 błędach lekcja przepadała i trzeba było ją powtarzać),
    postęp nauki na koncie (`gk_ak_stan`, REST `stan`), nowa ścieżka „Trasa Wafla” zamiast zygzaka kółek (etapy jak bilety,
    przystanki z pieczątką „zaliczone”, „Paczka od Wafla” zamiast skrzyni, łapka zamiast płomienia serii, płaskie przyciski).
    Zasada: nie wracać do rozwiązań kojarzonych z Duolingo (zygzak kółek, serca, płomień, skrzynie, przyciski 3D).
  Aktualizacja: `aplikacja/pakuj-wtyczke.sh` → commit `wtyczki/guliwera-akademia.zip` → wgrać ZIP z GitHub raw (hash commita, overwrite).
- Strona 112 „Aplikacja” (https://guliwera4.pl/aplikacja/): opis, instrukcja instalacji, kod QR. W menu pozostałych stron jeszcze nie ma linku.
- Sklepy: Google Play przez TWA (PWABuilder), wymaga konta Google Play Console i pliku /.well-known/assetlinks.json; App Store wymaga konta Apple Developer i Maca.

## Następny projekt
Aplikacja do nauki dla młodych managerów: krótkie codzienne lekcje, seria dni, punkty, poziomy.
Wiedza z publicznie opisanych frameworków strategii i zarządzania (np. macierz BCG, 7S, MECE, piramida Minto).
Oryginalna marka Guliwera 4, bez logo i materiałów chronionych prawem autorskim.

## Mapa prac nad guliwera4.pl
Wszystkie czaty o stronie mają w Claude tag **guliwera4.pl**.
- „Dostęp do strony”: budowa strony WordPress, sklep, wtyczki.
- „Aplikacja do nauki dla młodych managerów (Guliwera 4)”: pierwsza wersja Akademii (zarchiwizowany).
- „Aplikacja Akademia Guliwera – nauka dla młodych managerów”: Akademia v2, logowanie, rabaty, przycisk na stronie.
- „Agent social media: posty FB i LinkedIn”: posty do social mediów.
- „Mailing i newsletter Guliwera 4”: maile techniczne (zamówienia, PDF, płatności) i marketingowe, kalendarz wysyłek.
- „Akademia Guliwera w Google Play i App Store”: publikacja aplikacji w sklepach.
