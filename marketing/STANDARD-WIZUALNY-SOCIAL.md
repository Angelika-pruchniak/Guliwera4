# Standard wizualny social mediów: jasno, ciepło, czysto (od 30.11.2026)

Decyzja Angeliki: zdjęcia i filmy mają być jasne i mocne jak na Instagramie, nie ciemne. Obowiązuje każdy czat, który robi zdjęcia, rolki, okładki i grafiki.

## Zasada
Każde zdjęcie i każdy film z Angeliką przechodzi przez jasny filtr, zanim pójdzie do publikacji. Nie publikujemy ciemnych, szarych ani niebieskawych kadrów.
Filtr zmienia tylko światło i kolor. Nie zmieniamy rysów twarzy, nie wygładzamy skóry i nie robimy retuszu twarzy.

## Ustawienia filtra (Lightroom Mobile, CapCut, Edits, edytor Instagrama)
| Suwak | Wartość |
|---|---|
| Ekspozycja / Jasność | +0,4 do +0,7 (Lightroom) / +20–30 (CapCut, Instagram) |
| Cienie | +30 |
| Światła | −15 (żeby nie przepalić ściany i włosów) |
| Biel | +10 |
| Kontrast | +5 |
| Temperatura | +5 do +8 (cieplej) |
| Nasycenie | +10 do +15 |
| Jaskrawość (Vibrance) | +15 |
| Ostrość | +15 |
| Winieta | 0 (bez przyciemniania rogów) |

Zapisz to jako własny preset „G4 jasny” i używaj go zawsze tego samego, żeby profil wyglądał spójnie.

## Ten sam filtr w automacie (ffmpeg, narzędzia/montaz)
```
eq=brightness=0.06:contrast=1.06:saturation=1.18:gamma=1.22,colorbalance=rs=0.02:bs=-0.03:rh=0.03:bh=-0.02,curves=all='0/0.04 0.5/0.6 1/1',unsharp=5:5:0.6
```
Średnia jasność kadru po filtrze: 175–195 (skala 0–255). Poniżej 160 = za ciemno, poprawić.

## Nagrywanie (żeby filtr miał z czego robić)
- Twarzą do okna, dzień, bez lampy sufitowej za plecami.
- Jasne tło (ściana, biuro, kawiarnia przy oknie); bez ciemnych ścian i wieczornego światła.
- Telefon: zablokuj ostrość i ekspozycję na twarzy, potem podnieś jasność o 1 kreskę.

## Grafiki
Tylko kolory marki na jasnym tle: krem #FFF6EE, koral #FF6B3D, róż #F4799F, liliowy #B9A5E3, żółty #FFC84A; atrament #3A2340 tylko na tekst. Bez ciemnych teł.

## Kontrola przed publikacją
1. Czy kadr jest jasny (twarz dobrze widoczna, ściana jasna, nie szara)?
2. Czy kolor skóry jest naturalny (nie pomarańczowy, nie szary)?
3. Czy siatka 9 ostatnich postów wygląda jasno i spójnie?
Jeśli choć jedno „nie”: poprawić filtr, nie publikować.
