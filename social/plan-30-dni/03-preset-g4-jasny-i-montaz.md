# Preset „G4 jasny” + jak pracujemy z montażem rolek

Standard: `marketing/STANDARD-WIZUALNY-SOCIAL.md` (main, 30.11). Tylko światło i kolor. Bez wygładzania skóry i bez retuszu twarzy.

## 1. Preset do wpisania (raz, potem jednym kliknięciem)

Nazwy suwaków różnią się trochę między aplikacjami i wersjami. Jeśli jakiegoś suwaka nie ma, pomiń go.

### Lightroom Mobile (zdjęcia i filmy) – najlepszy wybór
Edycja → kolejno:
- **Światło:**
  - Ekspozycja **+0,5** (zakres +0,4–0,7: daj więcej, jeśli kadr jest ciemny)
  - Kontrast **+5**
  - Światła **−15**
  - Cienie **+30**
  - Biel **+10**
- **Kolor:**
  - Temperatura **+6**
  - Jaskrawość **+15**
  - Nasycenie **+10**
- **Efekty:** Winieta **0**
- **Szczegóły:** Ostrość **+15**

Zapis presetu: ⋯ (prawy górny róg) → **Utwórz ustawienie wstępne** → nazwa **G4 jasny** → zaznacz Światło, Kolor, Efekty, Szczegóły → ✓.
Potem przy każdym zdjęciu lub filmie: **Ustawienia wstępne → Użytkownika → G4 jasny**.

### CapCut (filmy)
Klip → **Dopasuj** (Adjust):
- Jasność **+25**
- Kontrast **+5**
- Podświetlenia (Highlights) **−15**
- Cienie **+30**
- Temperatura **+6**
- Nasycenie **+12**
- Ostrość **+15**
- Winieta **0**

Zapis: **Zapisz ustawienia / Dodaj do ulubionych** (zależnie od wersji). Na kolejnym klipie: **Zastosuj do wszystkich**.

### Edits (aplikacja Instagrama do montażu)
Klip → **Dopasuj**:
- Jasność **+25**
- Kontrast **+5**
- Światła **−15**
- Cienie **+30**
- Ciepło **+6**
- Nasycenie **+12**
- Wyostrzenie **+15**
- Winieta **0**

Jeśli Edits pozwala zapisać ustawienie, nazwij je **G4 jasny**. Jeśli nie, kopiuj dopasowanie z poprzedniego klipu.

### Edytor Instagrama (zdjęcie w poście)
Edytuj:
- Jasność **+25**
- Kontrast **+5**
- Ciepło **+6**
- Nasycenie **+12**
- Podświetlenia **−15**
- Cienie **+30**
- Wyostrzenie **+15**
- Winietowanie **0**

Instagram nie zapisuje presetów, więc lepiej obrobić zdjęcie wcześniej w Lightroomie.

### Kontrola przed publikacją (3 pytania)
1. Twarz dobrze widoczna, ściana jasna, nie szara?
2. Skóra naturalna (nie pomarańczowa, nie szara)?
3. Siatka 9 ostatnich postów jasna i spójna?

Jedno „nie” = poprawić, nie publikować.

**Nagrywanie:**
- twarzą do okna, w dzień;
- zablokuj ostrość i ekspozycję na twarzy (przytrzymaj palec), potem podnieś jasność o 1 kreskę.

## 2. Co sprawdziłam i poprawiłam u siebie (30.11)

| Materiał | Było | Jest |
|---|---|---|
| Portret w jasnym garniturze | jasność 160 | **191** (po filtrze) |
| Różowy garnitur | 136 | **187** |
| Czarna bluzka z laptopem | 131 | **181** |
| Czerwona sukienka | 168 | **194** |
| 09 kanapa | 188 | **194** |
| 07 portret | 200 | bez zmian (już jasny) |
| Wyróżnienie 2023 (wieczór) | 100 | **177**, ale to nadal zdjęcie z wieczoru: **tylko w małej ramce, nie na cały kadr** |

- Jasne wersje zdjęć: `brand/zdjecia-angelika/jasne/`. Wszystkie grafiki biorą zdjęcia już stąd.
- **Slajdy końcowe karuzel:** zamiast granatowego tła jest jasny róż (standard: bez ciemnych teł).
- **Okładka „Pogaduchy”:** zamiast granatowego cienia jest kremowe przejście, a tytuł jest atramentem. Jasność okładki: 203.
- **Podpis na grafikach:** zmieniony na **@angelika.pgaszczyk**.
- **Narzędzie:** `social/narzedzia/g4_jasny.py` stosuje filtr ze standardu do zdjęć i filmów i mierzy jasność (cel 175–195).
- **Uwaga:** część karuzel ma jeszcze stare CTA (Strategia za 39 zł / Akademia). Przerobię je po akceptacji planu przebudowy (`01-audyt-i-plan-przebudowy.md`). Promocję Akademii prowadzi teraz osobny czat.

## 3. Montaż rolek: Opus Clip + CapCut/Edits

**Podział pracy:**
1. **Ty:** nagrywasz odcinek Pogaduch i wrzucasz plik na Google Drive.
2. **Opus Clip** proponuje klipy. Ty albo czat-wykonawca robicie montaż w CapCut/Edits z presetem „G4 jasny”.
3. **Ja** daję do każdego odcinka:
   - **Momenty:** 6–8 fragmentów z minutą start–koniec i powodem („puenta”, „śmieszne”, „mocne zdanie”). Do tego jakie zdanie dać jako hak w 1. sekundzie.
   - **Podpisy:** tekst pod rolkę (2–4 zdania + pytanie). Co druga rolka z „napisz PLAN”. 3–5 hashtagów.
   - **Napis na ekranie (hak):** 3–6 słów na pierwsze 2 sekundy.
   - **Okładki:** szablon „Pogaduchy na Guliwera 4” z kadrem z filmu (`social/plan-30-dni/okladki.html`). Podmieniam kadr i tytuł, renderuję PNG 1080×1920.
   - **Posty LinkedIn:** 3–4 z tej samej historii.

Do wyboru momentów potrzebuję pliku z odcinkiem (albo transkrypcji z Opus Clip, jeśli łatwiej ją wyeksportować).
