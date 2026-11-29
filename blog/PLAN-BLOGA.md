# Blog Guliwera 4: plan (szkic do akceptacji)

> **29.11.2026: blog wstrzymany do odwołania** (STRATEGIA-30-DNI.md na main). Zadanie cotygodniowe wyłączone.

Status: **SZKIC**. Nic nie jest opublikowane. Wpisy trafią do WordPressa jako szkice dopiero po „OK” Angeliki.

## Dla kogo i po co
Kobiety w biznesie, właścicielki małych firm, młode managerki. Blog łączy dwa światy marki:
**liczby i strategię** (Kierunek Zysk, Akademia) oraz **wizerunek** (jak wyglądać i czuć się pewnie w pracy).
Ton: konkretnie, z humorem, bez „musisz”. Styl: klasyczna elegancja („old money”, perły, granat, krem, wielbłądzi,
błękit, burgund). To inspiracja stylem, bez zdjęć i nazwisk znanych osób.

## Kategorie (5)
| Kategoria | Slug | Co tu trafia |
|---|---|---|
| Lookbooki | `/blog/lookbooki/` | sezonowe lookbooki, moodboardy, stylizacje na okazje |
| Styl i wizerunek | `/blog/styl/` | kapsuła, kolory, dress code, wystąpienia, zdjęcia na LinkedIn |
| Zakupy z głową | `/blog/zakupy/` | TK Maxx, Half Price, wyprzedaże, skład tkanin, koszt jednego noszenia |
| Biznes i strategia | `/blog/biznes/` | strategia, finanse firmy, ceny, marża, decyzje (link do produktów Kierunek Zysk) |
| Rozwój i kariera | `/blog/rozwoj/` | przywództwo, nawyki, finanse osobiste, negocjacje, pierwsza rola managerska |

Tagi pomocnicze: `jesień-zima`, `do biura`, `wystąpienia`, `polskie marki`, `budżet`, `dla managerek`.

## Plan publikacji: 8 tygodni (2 wpisy tygodniowo)
Wtorek: wpis modowy · Czwartek: wpis biznesowy. Start: tydzień od 23.11.2026.

| Tydz. | Wtorek (moda) | Czwartek (biznes / rozwój) |
|---|---|---|
| 1 (24.11 / 26.11) | **Lookbook jesień–zima 2026: 10 stylizacji do pracy** | Black Friday w firmie: kiedy rabat zjada marżę (kalkulator) |
| 2 (1.12 / 3.12) | Kapsuła 22 elementów: ile kosztuje i ile razy ją założysz | Strategia na 1 stronie: plan na 2027 w 60 minut |
| 3 (8.12 / 10.12) | TK Maxx bez chaosu: działy, metki, dni dostaw, checklista | Podsumowanie roku w małej firmie: 5 liczb, które warto znać |
| 4 (15.12 / 17.12) | Kolacja firmowa i Wigilia z zespołem: 4 stylizacje | Jak rozmawiać o podwyżce (i o cenach z klientem) |
| 5 (29.12 / 31.12) | Wyprzedaże po świętach: lista zakupów zamiast impulsu | Planer 90 dni: pierwszy kwartał 2027 krok po kroku |
| 6 (5.01 / 7.01) | Skład metki: wełna, kaszmir, wiskoza czy poliester? | Pierwsze 90 dni jako managerka: co robić, czego nie |
| 7 (12.01 / 14.01) | Half Price: jak szukać perełek (buty, torebki, płaszcze) | Finanse osobiste przedsiębiorczyni: wypłata, poduszka, podatki |
| 8 (19.01 / 21.01) | Wystąpienie na scenie: co założyć, żeby myśleć o treści, nie o żakiecie | Decyzje bez paniki: dziennik decyzji w praktyce |

Każdy wpis biznesowy kończy się linkiem do jednego pasującego produktu z /materialy/ lub lekcji w Akademii.

## Szablon wpisu
**SEO**
- Tytuł SEO: do 60 znaków, fraza na początku (np. „Lookbook jesień–zima 2026: stylizacje do pracy”).
- Slug: krótki, bez polskich znaków (`lookbook-jesien-zima-2026`).
- Meta opis: 140–155 znaków, korzyść + zaproszenie („10 gotowych stylizacji z polskich marek, kapsuła i sposoby, jak kupić taniej.”).
- Obraz wyróżniający 1200×630 (Canva, paleta Guliwera 4), tekst alternatywny po polsku.

**Struktura**
1. H1 = tytuł wpisu.
2. Lead (2–3 zdania): problem + obietnica.
3. Ramka „W skrócie” (3 punkty) – krem #FFF6EE, ramka liliowa #B9A5E3.
4. H2 sekcje (3–6), H3 dla stylizacji / kroków. Akapity do 4 zdań.
5. Wstawka odręczna (Caveat, koral #FF6B3D): jedna myśl Angeliki („Moja zasada: …”).
6. Tabela lub checklista do pobrania (lead magnet).
7. CTA: Akademia (https://guliwera4.pl/aplikacja/) lub materiał (https://guliwera4.pl/materialy/).
8. „Przeczytaj też”: 2 linki wewnętrzne (moda ↔ biznes).
9. Stopka: data sprawdzenia cen, informacja o linkach partnerskich (jeśli są).

**Wygląd** (Fraunces nagłówki, DM Sans tekst, Caveat wstawki; tło krem, tekst atrament #3A2340, akcenty granat #1E2A4A).
Szablon wpisu jest gotowy (wtyczka guliwera-strona 1.4, czat „Dostęp do strony”):
- lista wpisów: https://guliwera4.pl/blog/ (strona 182); „Blog” pojawi się w menu automatycznie po publikacji pierwszego wpisu;
- nad treścią automatycznie: „← Blog · Kategoria”, tytuł, data, autor, czas czytania i **obrazek wyróżniający** (ustawiać w każdym wpisie, nie powtarzać go w treści);
- pod treścią automatycznie: granatowy box Akademii i linki poprzedni/następny wpis, więc **nie dodajemy CTA Akademii ręcznie**;
- klasy do bloków: `.g4-skrot` (ramka „W skrócie”, pierwszy `<strong>` = nagłówek), `.g4-odrecznie` (Caveat, koral), `.g4-cta` (przycisk koral).

## Stan w WordPressie (17.11.2026)
- Kategorie: Lookbooki (19), Styl i wizerunek (20), Zakupy z głową (21), Biznes i strategia (22), Rozwój i kariera (23).
- Wpis 184 „Lookbook jesień–zima 2026…” – **szkic**, czeka na OK Angeliki. Pola SEO (tytuł/opis) do wpisania ręcznie: API ich nie zapisuje.

## Linki partnerskie (jeśli Angelika zdecyduje się na afiliację)
- Oznaczenie przy samym linku lub tuż nad listą: **„link afiliacyjny: jeśli kupisz, dostanę prowizję, Ty nie płacisz więcej”**.
- Na początku wpisu jedno zdanie: „Wpis zawiera linki afiliacyjne”. Gdy marka płaci za wpis: **„Reklama / współpraca z marką X”** (zgodnie z rekomendacjami UOKiK dot. oznaczania treści reklamowych).
- W HTML: `rel="sponsored nofollow noopener"`.
- Strona „Zasady współpracy i linków” w stopce bloga (do przygotowania przez czat „Dostęp do strony”).
- Zasada redakcyjna: polecamy tylko to, co poleciłybyśmy bez prowizji; link afiliacyjny nie zmienia wyboru produktu.
- Polskie programy do sprawdzenia: sieci afiliacyjne obsługujące sklepy modowe (np. Answear, Modivo, eobuwie, Zalando). Warunki do weryfikacji przed decyzją.

## Formaty lookbooku
1. Wpis na blogu (WordPress, szkic).
2. Lookbook w Canvie (A4 pionowo, 14–16 stron) → eksport PDF (lead magnet za zapis na newsletter).
3. Karuzela na Instagram (1080×1350, 10 slajdów) z tego samego projektu.

## Lookbook „The Modern Classic Edit” – stan (18.11.2026)
- WordPress: wpis 184 (szkic), tytuł „The Modern Classic Edit: lookbook jesień–zima 2026/2027”, okładka media 209, grafiki AI 209–214.
- Źródło wpisu: `blog/lookbook-jesien-zima-2026/wpis-modern-classic.html`; grafiki: `blog/lookbook-jesien-zima-2026/grafiki/`.
- Starsza wersja (10 plansz z ilustracjami, PDF, karuzela) zostaje w repo jako materiał pomocniczy.

### Do dopracowania
- [ ] Konkretne modele zamiast linków do kategorii: marynarka w kratę (Mohito), długi płaszcz (Molton), golf kobaltowy.
- [ ] Ceny „na stronie” (golf Wólczanka, botki brązowe Ryłko) – uzupełnić po sprawdzeniu w sklepach.
- [ ] Nowe grafiki AI (Canva) z 3 stylizacjami z realnych produktów + podpisy ze strzałkami – po zgodzie Angeliki na pisanie promptów.
- [ ] PDF i karuzela Instagram z nowych grafik.
- [ ] SEO (tytuł, opis) wpisać ręcznie w panelu Yoast.
- [ ] Usunąć z biblioteki mediów nieużywane plansze (media 186–196, 198–207), jeśli Angelika zgodzi się.
- [x] Opublikowano 19.11.2026 (decyzja Angeliki z 18.11: publikacja automatyczna, 1 wpis tygodniowo; zadanie cykliczne wt 10:17).

## Wpis 24.11.2026 – ZREALIZOWANY 23.11 (Black Friday, post 272). Zadanie 24.11 bierze następny temat z blog/OPUBLIKOWANE.md

### Wytyczne Black Friday (archiwum, od czatu marketingowego, 23.11)
- Temat: „Black Friday w małej firmie: jak zarobić, nie obniżając cen”.
- Fraza kluczowa Yoast: **„black friday mała firma”** (tytuł SEO i meta opis celują w nią; ruch na blogu w tyg. 16–22.11: 2 wyświetlenia).
- Linki obowiązkowe:
  - Akademia: https://guliwera4.pl/aplikacja/?utm_source=blog&utm_medium=wpis&utm_campaign=black-week-bez-rabatow
  - „Strategia na 1 stronie” – strona produktu w sklepie (/produkt/…) z utm_source=blog&utm_medium=wpis&utm_campaign=black-week-bez-rabatow.
- Maskotka, jeśli występuje: nowy Wafel G4 (/wp-content/plugins/guliwera-strona/g4/wafel-{macha,radosc,brawo}.webp).
