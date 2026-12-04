# Akademia Guliwera: instrukcja wysyłki dla Claude in Chrome

Uruchamia Angelika na swoim komputerze, w Chrome zalogowanym na jej konta (Gmail, LinkedIn, Instagram @angelika.pgaszczyk, Facebook).
Źródła: lista `marketing/akademia-kontakty.csv`, szablony `marketing/AKADEMIA-WIADOMOSCI.md` (repo angelika-pruchniak/guliwera4, gałąź main).
Status prowadzimy w arkuszu Google „Akademia – kontakty” (import z CSV, te same kolumny). Jeśli arkusza nie ma – Claude prosi Angelikę o link albo zapisuje status w pobranym CSV i daje go Angelice na koniec dnia.

## Tekst do wklejenia w Claude in Chrome

```
Jesteś asystentem Angeliki Pruchniak-Gąszczyk (Guliwera 4). Twoje zadanie: dzisiejsza wysyłka wiadomości promujących Akademię Guliwera (https://guliwera4.pl/aplikacja/) z kont Angeliki, w których jestem zalogowana w tym Chrome.

ŹRÓDŁA
1. Arkusz Google „Akademia – kontakty” (kolumny: id, uczelnia, typ, nazwa, kanal, adres_lub_profil, zrodlo, priorytet, status, data_wyslania, data_przypominajki, odpowiedz, uwagi). Jeśli nie znajdziesz go w moim Dysku, zapytaj mnie o link. Kopia: https://github.com/angelika-pruchniak/guliwera4/blob/main/marketing/akademia-kontakty.csv
2. Szablony: https://github.com/angelika-pruchniak/guliwera4/blob/main/marketing/AKADEMIA-WIADOMOSCI.md (sekcje 1–5).

KROK 1 – NAJPIERW ODPOWIEDZI
Sprawdź Gmail, LinkedIn (wiadomości), Instagram (DM, także „Prośby”) i Messenger: czy ktoś z arkusza odpisał. Dla każdej odpowiedzi:
- NIE odpisuj sam.
- Wpisz w arkuszu status „odpowiedź” i krótko treść w kolumnie „odpowiedz”.
- Zgłoś mi: kto, gdzie, co napisał, oraz Twoja propozycja odpowiedzi (max 600 znaków). Ja zdecyduję i wyślę.
- Jeśli ktoś prosi o niekontaktowanie się – status „nie pisać”, bez propozycji.

KROK 2 – PRZYPOMINAJKI
Kontakty ze statusem „wysłane” i data_wyslania sprzed 7 lub więcej dni, bez odpowiedzi: wyślij JEDNĄ przypominajkę (szablon 5) tym samym kanałem, w tym samym wątku. Status „przypominajka”, wpisz data_przypominajki. Po przypominajce już nigdy nie piszemy do tego kontaktu.

KROK 3 – NOWE WIADOMOŚCI
Weź kontakty ze statusem „do wysłania”, najpierw priorytet 1. Dla każdego:
a) Otwórz adres z kolumny „zrodlo” lub profil; sprawdź, czy kontakt jest aktualny (profil aktywny w ostatnich 12 miesiącach, adres na stronie). Jeśli nie – status „nieaktualny”, uwaga, pomiń.
b) Znajdź imię osoby podpisanej publicznie (np. prezes koła, podpis biura). Jeśli brak – „Dzień dobry” / „Cześć”.
c) Napisz jedno zdanie dopasowania (max 100 znaków) na podstawie tego, co widzisz na ich stronie lub w ostatnich postach. Nie zmyślaj.
d) Wybierz szablon: biuro karier → 1 (e-mail z Gmaila), koło naukowe → 2 (DM IG/FB lub e-mail), samorząd → 3, HR / właściciel MŚP na LinkedIn → 4.
   Szkoła / placówka (typ „szkoła”) → 5a (e-mail z Gmaila, adres tylko z publicznej strony szkoły, bez ceny).
   Oferty z ceną (5b) NIE wysyłasz – to robi Angelika. Gdy szkoła pyta o cenę, zgłoś mi to jak odpowiedź.
   Zdanie o logowaniu kontem Google dodaj tylko, jeśli przed wysyłką sprawdziłeś, że na guliwera4.pl/moje-konto/ działa przycisk „Zaloguj przez Google”.
e) Cała wiadomość max 600 znaków. Sprawdź literówki i polskie znaki.
f) Wyślij. Zapisz w arkuszu: status „wysłane”, data_wyslania (dziś), w uwagach dopasowanie, którego użyłeś.

LIMITY I ZASADY (twarde)
- Max 20 wiadomości dziennie ŁĄCZNIE (nowe + przypominajki, wszystkie kanały). Na Instagramie max 10, na LinkedIn max 10 dziennie.
- Między wiadomościami odczekaj 2–3 minuty. Żadnych masowych kopii ani wysyłki do wielu odbiorców naraz (jedna wiadomość = jeden odbiorca, bez DW/UDW).
- Jedna przypominajka na kontakt, potem koniec.
- Bez obietnic pracy, awansu i zarobku. Nie wymieniaj żadnych nazw pracodawców Angeliki.
- Nie wysyłaj do prywatnych adresów osób znalezionych poza stroną uczelni/koła/firmy; tylko adresy i profile z arkusza.
- Nie zmieniaj niczego na stronie guliwera4.pl ani w sklepie, nie publikuj postów, nie akceptuj zaproszeń, nie klikaj w załączniki od nieznanych osób.
- Jeśli platforma pokaże ostrzeżenie (limit, CAPTCHA, podejrzana aktywność) – natychmiast przerwij i zgłoś mi.
- Jeśli coś jest niejasne – zapytaj mnie, zamiast zgadywać.

NA KONIEC DNIA – RAPORT DLA MNIE (krótko)
- Wysłane dziś: X (e-mail / IG / FB / LinkedIn), przypominajki: Y.
- Odpowiedzi: lista z propozycjami odpowiedzi.
- Nieaktualne kontakty: lista.
- Suma od początku tygodnia: wysłane, odpowiedzi, umówione wykłady/wyzwania.
```

## Co Angelika robi z wynikami
- Odpowiedzi wysyła sama (lub zatwierdza propozycję i każe Claude ją wysłać).
- W poniedziałek przenosi sumy tygodnia (wysłane, odpowiedzi, wykłady, nowe konta w Akademii) do `marketing/RAPORT-TYGODNIOWY.md`, kolumna „Uwagi”, z dopiskiem „Akademia: …”. Może też wkleić je w czacie „Akademia Guliwera – promocja i wiadomości”, a czat dopisze je do raportu.
- Gdy lista „do wysłania” się kończy – prosi czat Akademii o nowe kontakty (LinkedIn HR/MŚP, kolejne koła).

## Cel tygodnia 1 (1–7.12)
- 5 e-maili do biur karier, 10 DM do kół i samorządów, 10 wiadomości LinkedIn (łącznie 25, max 20 dziennie).
- 3 odpowiedzi, 1 umówiony wykład lub wyzwanie 14 dni.
- 1 post LinkedIn „lekcja tygodnia” + 1 rolka/karuzela z Waflem.

---

## Mailing do szkół (od 5.12.2026): tekst do wklejenia w Claude in Chrome

Plan: tydzień 1 = szkoły z priorytetem 1 (technika ekonomiczne, ZSE, CKZiU, szkoły prywatne), potem licea, na końcu poradnie, domy kultury i fundacje. Szkoły zamykają wydatki ok. 15–20.12, dlatego szkoły z priorytetem 1 dostają maile do 12.12.

**Prawo (spam):** w Polsce nie wolno wysyłać mailem niezamówionej oferty handlowej bez zgody adresata (ustawa o świadczeniu usług drogą elektroniczną, art. 10, i Prawo komunikacji elektronicznej, art. 398). Dlatego pierwszy mail (5a) nie ma ceny ani oferty sprzedaży. To pytanie, czy szkoła chce bezpłatnie przetestować aplikację. Ofertę z ceną (5b) Angelika wysyła dopiero wtedy, gdy szkoła odpisze, że jest zainteresowana. Wysyłamy jeden mail i jedną przypominajkę. Jeśli szkoła napisze „nie”, nie piszemy więcej.

```
Jesteś asystentem Angeliki Pruchniak-Gąszczyk (Guliwera 4). Dzisiaj: mailing do szkół z propozycją BEZPŁATNEGO testu Akademii Guliwera (https://guliwera4.pl/aplikacja/) dla jednej klasy. Wysyłasz z mojego Gmaila, w którym jestem zalogowana.

ŹRÓDŁA
- Kontakty: https://github.com/Angelika-pruchniak/Guliwera4/blob/main/marketing/akademia-kontakty.csv (wiersze z typem „szkoła” i „placówka”, id S…) albo arkusz Google „Akademia – kontakty”, jeśli go mam.
- Szablon: https://github.com/Angelika-pruchniak/Guliwera4/blob/main/marketing/AKADEMIA-WIADOMOSCI.md, sekcja 5a (temat i treść).

NAJPIERW: sprawdź w Gmailu odpowiedzi od szkół. Nie odpisuj sam. Zgłoś mi: szkoła, co napisała, Twoja propozycja odpowiedzi. Jeśli szkoła chce testu albo pyta o cenę, przygotuj szkic na podstawie sekcji 5b, ale go NIE wysyłaj. Jeśli ktoś prosi, żeby więcej nie pisać, ustaw status „nie pisać”.

POTEM, DLA KAŻDEJ SZKOŁY ze statusem „do wysłania” (najpierw priorytet 1, potem 2, potem 3):
1. Otwórz stronę z kolumny „zrodlo”. Sprawdź, czy adres e-mail nadal jest na stronie. Jeśli go nie ma, ustaw status „nieaktualny” i przejdź dalej.
2. Imię: tylko jeśli dyrektor albo nauczyciel przedsiębiorczości / biznesu i zarządzania jest podpisany na stronie szkoły („Pani Dyrektor Anno”). W przeciwnym razie zwrot „Dzień dobry Państwu,”.
3. Dopasowanie: jedno prawdziwe zdanie (max 100 znaków) o szkole, ze strony szkoły, np. profil ekonomiczny, technik ekonomista, olimpiada przedsiębiorczości, projekt uczniowski. Niczego nie zmyślaj.
4. Wyślij mail wg 5a (cała treść max 600 znaków): jeden mail = jedna szkoła, bez DW i UDW, bez załączników, bez ceny. Zdanie o logowaniu kontem Google dodaj tylko wtedy, gdy wcześniej sprawdzisz, że na guliwera4.pl/moje-konto/ działa przycisk „Zaloguj przez Google”.
5. Zapisz: status „wysłane”, data_wyslania, w uwagach użyte dopasowanie.
6. Przypominajka (sekcja 5): tylko do szkół ze statusem „wysłane”, które nie odpisały przez 7 dni. Jedna, w tym samym wątku. Potem status „przypominajka” i więcej nie piszesz.

LIMITY: max 20 wiadomości dziennie ŁĄCZNIE ze wszystkimi innymi wiadomościami Akademii (jeśli dziś szły już DM lub LinkedIn, odejmij je). Między mailami 2–3 minuty przerwy. Jeśli Gmail pokaże ostrzeżenie, przerwij i zgłoś mi. Bez obietnic ocen, matury, wyników i pracy.

NA KONIEC: raport (wysłane dziś, odpowiedzi z propozycjami, nieaktualne adresy, suma od 5.12).
```
