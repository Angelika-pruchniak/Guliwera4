# Eksport lekcji otwartych (CC BY-NC-SA 4.0)

Pliki w tym folderze generuje skrypt `npm run eksport` (`scripts/eksport-lekcji.ts`) z treści aplikacji.
Nie edytuj ich ręcznie – zmiany wprowadzaj w `src/content/` i uruchom eksport ponownie.

- Eksportowane są **tylko działy otwarte** (`otwarte: true` w treści): dziś prototyp „Erasmus+ demo” (`eplus1`, 3 lekcje).
  Płatne lekcje Akademii (ścieżki Biznes i AI) nie są eksportowane i nie są na licencji CC.
- Dla każdego języka (`pl/`, `en/`, `lv/`): `.md` (edytowalny, do publikacji) i `.html` (karta pracy do druku,
  klucz odpowiedzi dla nauczyciela na osobnej stronie). Wersja LV to melnraksts (do weryfikacji).
- Licencja: Creative Commons BY-NC-SA 4.0, autor: Guliwera 4. W każdym pliku jest stopka z licencją i autorem.
- Informacja o współfinansowaniu UE: `FINANSOWANIE_UE=1 npm run eksport` – używać dopiero po przyznaniu grantu,
  po sprawdzeniu brzmienia z umową grantową i dodaniu oficjalnego logo.
