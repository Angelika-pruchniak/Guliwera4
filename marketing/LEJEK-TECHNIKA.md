# Lejek – lista kontrolna techniczna (stan 30.11.2026)

Ten czat NIE zmienia strony. Kto robi: **A** = Angelika klika sama, **D** = czat „Dostęp do strony” (Angelika przekazuje mu punkt), **M** = czat „Mailing i newsletter”.
Wysyłka maili i newslettera do ludzi tylko za zgodą Angeliki. Bez zamówień testowych, bez zmian w Stripe i WooCommerce.

## 1. Zapis na stronie /strategia-na-1-stronie-za-darmo/
- [ ] **A** Włączyć zapisy: wp-admin → Ustawienia → Newsletter Guliwera → zaznaczyć „Newsletter włączony” → Zapisz. (Bez tego formularz `[gk_newsletter zrodlo="strategia"]` nie zbiera adresów.)
- [ ] **A** Zapis testowy własnym, prywatnym adresem (np. z dopiskiem +test) na telefonie i komputerze. To nie jest zamówienie, tylko zapis.
- [ ] **D** Sprawdzić: formularz widoczny na telefonie, pole zgody RODO obecne, komunikat po zapisie po polsku, adres pojawia się na liście z oznaczeniem źródła „strategia”.
- [ ] **D** Po włączeniu newslettera: strona produktu 69 (Strategia 39 zł) i „dodaj do koszyka” przekierowują na darmowy zapis (kod jest we wtyczce guliwera-strona 2.9) – tylko sprawdzić, że działa, bez zakupu.

## 2. Mail z PDF
- [ ] **A** Na adres testowy przyszedł mail z linkiem do PDF w ciągu 5 minut (sprawdzić też Spam/Oferty).
- [ ] **D** Link w mailu otwiera PDF (`/wp-content/uploads/gk-darmowe/Strategia-na-1-stronie-Guliwera4.pdf`), plik nie jest pusty, ustawienie `plik_s1s` w opcjach newslettera wskazuje ten plik.
- [ ] **D** Nadawca „Guliwera 4 <kontakt@guliwera4.pl>”, wysyłka przez SMTP nazwa.pl (SPF/DKIM ok – mail nie ląduje w spamie Gmaila).
- [ ] **D + czat PDF** Gdy Angelika zaakceptuje Strategię 2.0 – podmiana pliku pod tym samym adresem.

## 3. Seria 5 maili
- [ ] **M** Treść 5 maili gotowa i zaakceptowana przez Angelikę (wartość → przykład → zaproszenie na rozmowę). Linki: Strategia → `/strategia-na-1-stronie-za-darmo/`, rozmowa → `/plan-2027/#formularz` (opcja `url_sesja`).
- [ ] **A** Maile testowe obejrzane na własnej skrzynce, zgoda na start serii.
- [ ] **D** Seria startuje automatycznie po zapisie (kolejność i odstępy dni zgodne z planem M), każdy mail ma link do wypisania.
- [ ] **D** Po tygodniu: adres testowy dostał kolejne maile serii we właściwych dniach.

## 4. Formularz rozmowy /plan-2027/#formularz dociera do Angeliki
- [ ] **D** Sprawdzić, na jaki adres Jetpack wysyła zgłoszenia formularza (domyślnie e-mail administratora strony) – ma to być skrzynka, którą Angelika czyta codziennie.
- [ ] **A** Wysłać 1 zgłoszenie testowe (opcja „Bezpłatna rozmowa 20 min”, w treści „TEST”) i sprawdzić, czy mail „Plan 2027: nowe zgłoszenie z guliwera4.pl” przyszedł (też Spam).
- [ ] **A** Zgłoszenia są też w wp-admin → Opinie (Feedback) – zajrzeć raz dziennie, na wypadek gdyby mail nie doszedł.
- [ ] **D** Jeśli mail nie dochodzi: ustawić odbiorcę formularza na właściwy adres i sprawdzić SMTP.

## 5. Gdzie prowadzą linki
- [ ] **A / czat IG i LI** Bio Instagrama i sekcja „Polecane” na LinkedIn → `/strategia-na-1-stronie-za-darmo/`.
- [ ] **A** Opis i przypięty komentarz Pogaduch na YouTube → ten sam link.

## Tekst do przekazania czatowi „Dostęp do strony”
```
Lejek darmowej Strategii i rozmowy – proszę o sprawdzenie (bez zmian w Stripe/WooCommerce, bez zamówień testowych, bez wysyłki maili do ludzi):
1) Po włączeniu newslettera przeze mnie: czy zapis na /strategia-na-1-stronie-za-darmo/ trafia na listę ze źródłem „strategia” i czy mail z PDF wychodzi (link działa, nadawca kontakt@guliwera4.pl, nie w spamie).
2) Czy opcja plik_s1s wskazuje gk-darmowe/Strategia-na-1-stronie-Guliwera4.pdf, a url_sesja – /plan-2027/#formularz.
3) Czy seria 5 maili startuje automatycznie po zapisie (gdy czat Mailing ją przekaże).
4) Na jaki adres idą zgłoszenia z formularza Jetpack na /plan-2027/ – ma to być moja codzienna skrzynka.
5) Czy przekierowanie produktu 69 na darmowy zapis działa po włączeniu newslettera.
Wynik wpisz do marketing/LEJEK-TECHNIKA.md (odhacz punkty).
```
