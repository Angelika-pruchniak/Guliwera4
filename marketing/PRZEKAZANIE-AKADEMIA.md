# Przekazanie: mailing Akademii Guliwera do szkół i uczelni (stan na 7.12.2026)

Dla czatu „Instrukcja z pliku PRZEKAZANIE” (Claude in Chrome na komputerze Angeliki). Przygotował czat „Akademia Guliwera – promocja i wiadomości”.
Zawsze najpierw `git pull` na `main`. Ten plik jest aktualny, a starsze ustalenia z czatów go nie zastępują.

## Co masz robić
Codziennie wysyłasz z Gmaila Angeliki maile i wiadomości promujące Akademię Guliwera (https://guliwera4.pl/aplikacja/). Jest ich **max 20 dziennie łącznie**. Na odpowiedzi nie odpisujesz: zgłaszasz je Angelice razem z propozycją odpowiedzi.

Dokładna procedura i tekst do wykonania: `marketing/AKADEMIA-INSTRUKCJA-CHROME.md`
- sekcja „Tekst do wklejenia” dotyczy uczelni, kół naukowych, samorządów studenckich i LinkedIna;
- sekcja „Mailing do szkół (od 5.12.2026)” dotyczy szkół i placówek. **To jest teraz priorytet.**

## Pliki
| Plik | Do czego |
|---|---|
| `marketing/akademia-kontakty.csv` | wszystkie kontakty i statusy: A001–A046 to uczelnie, S001–S070 to szkoły i placówki |
| `marketing/AKADEMIA-WIADOMOSCI.md` | szablony: 1–4 uczelnie i LinkedIn, **5a pierwszy mail do szkoły**, 5 przypominajka, 5b oferta z ceną (wysyła tylko Angelika) |
| `marketing/AKADEMIA-INSTRUKCJA-CHROME.md` | procedura krok po kroku |
| `marketing/Akademia-Guliwera-oferta-dla-szkol.pdf` | oferta z cenami: **nie załączasz jej**, wysyła ją tylko Angelika w mailu 5b |
| `marketing/Akademia-Guliwera-zgoda-rodzica.pdf` | **WSTRZYMANA**: nie wysyłać, czeka na decyzję Angeliki |
| `marketing/AKADEMIA-PROMOCJA.md` | plan, cennik, prawo (VAT, RODO), gotowość aplikacji |
| `marketing/AKADEMIA-SZKOLY-DOPASOWANIE.md` | jak Akademia pasuje do przedmiotu „biznes i zarządzanie”: argumenty, gdy szkoła pyta |

## Kolejność wysyłki do szkół
1. Lublin, priorytet 1 (technika ekonomiczne, ZSE, CKZiU, szkoły prywatne).
2. Reszta województwa, priorytet 1.
3. Licea (priorytet 2).
4. Poradnie, domy kultury i fundacje (priorytet 3).

Cel: **wszystkie szkoły z priorytetem 1 dostaną maile do 9.12**, bo szkoły zamykają budżety około 15–20.12.

## Twarde zasady (stan na 7.12)
- **Każdy adres szkoły pochodzi z wyszukiwarki i nie był sprawdzony.** Przed wysyłką otwórz stronę z kolumny `zrodlo` i potwierdź adres. Jeśli go tam nie ma, ustaw status „nieaktualny” i pomiń szkołę.
- **Pierwszy mail (5a): bez ceny, bez załącznika, bez wzmianki o logowaniu przez Google.** Logowanie przez Google jeszcze nie działa. Czat „Dostęp do strony” da znać, kiedy zacznie.
- **Zasada antyspamowa:** ofertę z ceną i PDF wysyła tylko Angelika, i tylko po odpowiedzi szkoły.
- **Testy tylko w klasach, w których uczniowie mają 16+** (klasy 2–4 liceum i technikum, CKZ, CKU), dopóki Angelika nie zaakceptuje zapisów prawnych. Jeśli szkoła pyta o młodsze klasy, zgłoś to Angelice.
- Jedna przypominajka po 7 dniach (szablon 5), potem koniec. Gdy ktoś pisze, żeby nie pisać, ustaw status „nie pisać”.
- Jeden mail to jedna szkoła, bez DW i UDW. Między wiadomościami 2–3 minuty przerwy. Ostrzeżenie Gmaila oznacza: stop i zgłoś Angelice.
- Bez obietnic ocen, matury, wyników, pracy i zarobków. Nie wymieniaj pracodawców Angeliki. Nie zmieniaj strony ani sklepu.
- Twarz Angeliki pokazujemy tylko na prawdziwych zdjęciach (`logo/angelika-portret-bialy.jpg`, `brand/zdjecia-sesja/07…`, `09…`). **Zdjęć 05 i 10 nie używać.**

## Po każdym dniu
- W CSV uzupełnij: `status`, `data_wyslania`, `uwagi` (dopasowanie, którego użyłeś). Zrób commit na `main` z opisem „Akademia: mailing DD.MM – X wysłanych”.
- Krótki raport dla Angeliki: ile wysłanych, odpowiedzi z propozycjami, nieaktualne adresy, suma od 5.12.
- W poniedziałek sumy tygodnia idą do `marketing/RAPORT-TYGODNIOWY.md`, kolumna „Uwagi”, z dopiskiem „Akademia: …”.

## Czeka na decyzję Angeliki (nie ruszać)
1. Granica wieku w Akademii: 13 lat czy tylko 16+.
2. Status VAT (ceny w ofercie są z 23% VAT).
3. Zgody rodziców: czy skany trafiają do Guliwera 4, czy zostają w szkole.
4. Polecenie w regionie (lekcja gratis za polecenie szkoły z Lubelszczyzny): czy zostaje w ofercie.
