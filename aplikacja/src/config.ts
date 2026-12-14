// Przełączniki wersji aplikacji (ustawiane przy budowaniu).

/**
 * Informacja o finansowaniu UE („Co-funded by the European Union” + zastrzeżenie).
 * DOMYŚLNIE WYŁĄCZONA. Włączyć dopiero po przyznaniu grantu Erasmus+:
 *   VITE_FINANSOWANIE_UE=1 npm run build   (albo ./pakuj-wtyczke.sh z tą zmienną)
 * Przed włączeniem: dodać oficjalne logo UE (z serwisu Komisji / FRSE) i sprawdzić brzmienie zastrzeżenia
 * z umową grantową i wytycznymi FRSE (teksty w src/i18n: eu.*).
 */
export const FINANSOWANIE_UE: boolean =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_FINANSOWANIE_UE === '1') ||
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.FINANSOWANIE_UE === '1'
