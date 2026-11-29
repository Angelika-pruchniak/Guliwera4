<?php
/**
 * Guliwera 4 – newsletter: treści maili (seria powitalna W1–W7, maile wyzwalane Z1–Z7, potwierdzenie P0).
 * Źródło treści: marketing/NEWSLETTER-AKADEMIA.md. Funkcje nie wołają WooCommerce: dostają gotowe dane.
 *
 * $k (kontakt): imie, email, zrodlo, potwierdzono (ts), token
 * $d (dane):    lekcje, seria, darmowe_ok, darmowe_zostalo, pro, kupon_kod, kupon_proc, kupon_do,
 *               kupil_strategia, kupil_planer, kupil_pakiet, url_potwierdz
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

/** Źródło zapisu z darmowej Strategii na 1 stronie (lead magnet, plan 30 dni z 29.11). */
define( 'GK_NL_ZRODLO_S1S', 'strategia_1str' );

/** Harmonogram serii: kod => dzień po potwierdzeniu. Darmowa Strategia → seria L1–L5, pozostałe zapisy → W1–W7. */
function gk_nl_seria( $k = null ) {
	if ( $k && isset( $k['zrodlo'] ) && GK_NL_ZRODLO_S1S === $k['zrodlo'] ) { return array( 'L1' => 0, 'L2' => 2, 'L3' => 4, 'L4' => 7, 'L5' => 10 ); }
	return array( 'W1' => 0, 'W2' => 1, 'W3' => 3, 'W4' => 6, 'W5' => 8, 'W6' => 10, 'W7' => 14 );
}

/** Adresy z planu 30 dni (ustawiane w panelu). */
function gk_nl_url( $klucz ) {
	$o = function_exists( 'gk_nl_opcje' ) ? gk_nl_opcje() : array();
	$d = array( 'url_s1s' => home_url( '/strategia-na-1-stronie-za-darmo/' ), 'url_sesja' => home_url( '/kontakt/' ) );
	return ! empty( $o[ $klucz ] ) ? $o[ $klucz ] : $d[ $klucz ];
}

/** Maile z ofertą (pomijane przy preferencji „tylko Akademia”). */
function gk_nl_z_oferta() { return array( 'L5', 'W5', 'Z1', 'Z1b', 'Z5', 'Z6b', 'Z7c' ); }

function gk_nl_utm( $url, $kod ) {
	if ( 0 !== strpos( $url, home_url() ) ) { return $url; }
	return add_query_arg( array( 'utm_source' => 'newsletter', 'utm_medium' => 'email', 'utm_campaign' => 'akademia_' . strtolower( $kod ) ), $url );
}

function gk_nl_cz( $k ) { return ! empty( $k['imie'] ) ? 'Cześć, ' . gk_ml_esc( $k['imie'] ) . '!' : 'Cześć!'; }

function gk_nl_p( $html, $styl = '' ) {
	return '<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#3A2340;' . $styl . '">' . $html . '</p>';
}

function gk_nl_ps( $html ) {
	return '<p style="margin:6px 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#7A6580;"><b>P.S.</b> ' . $html . '</p>';
}

/** Obrazek Wafla w mailu (z wtyczki „Guliwera – powiadomienia Akademii”, jeśli jest). */
function gk_nl_wafel( $poza, $alt ) {
	if ( ! function_exists( 'gk_pw_obrazek' ) ) { return ''; }
	return '<p style="margin:0 0 16px;text-align:center;"><img src="' . gk_ml_esc( gk_pw_obrazek( $poza ) ) . '" width="160" height="160" alt="' . gk_ml_esc( $alt ) . '" style="display:inline-block;border:0;border-radius:24px;"></p>';
}

function gk_nl_link( $txt, $url ) { return '<a href="' . gk_ml_esc( $url ) . '" style="color:#E8512A;font-weight:bold;">' . gk_ml_esc( $txt ) . '</a>'; }

function gk_nl_powod( $k ) {
	$zr = array(
		'formularz_pakiet'      => 'na stronie Pakietu startowego',
		'strategia_1str'        => 'przy pobieraniu darmowej Strategii na 1 stronie',
		'akademia_rejestracja'  => 'przy zakładaniu konta w Akademii Guliwera',
		'akademia_profil'       => 'w Profilu Akademii Guliwera',
		'zamowienie'            => 'przy zamówieniu w sklepie',
	);
	$skad = isset( $zr[ $k['zrodlo'] ] ) ? $zr[ $k['zrodlo'] ] : 'na guliwera4.pl';
	$kiedy = ! empty( $k['potwierdzono'] ) ? ' (' . wp_date( 'j.m.Y', (int) $k['potwierdzono'] ) . ')' : '';
	return 'Dostajesz tego maila, bo zapisano ten adres na newsletter Guliwera 4 ' . $skad . $kiedy . '. [[GK_WYPIS]]';
}

/**
 * Zwraca array( temat, treść dla gk_ml_layout() ) albo array( '', array() ), gdy mail nie dotyczy kontaktu.
 */
function gk_nl_tresc( $kod, array $k, array $d ) {
	$akad   = gk_nl_utm( home_url( '/akademia/' ), $kod );
	$pakiet = gk_nl_utm( add_query_arg( 'gk_nl_pakiet', $k['token'], home_url( '/' ) ), $kod );
	$sklep  = function ( $id ) use ( $kod ) {
		$u = function_exists( 'get_permalink' ) && function_exists( 'wc_get_product' ) && wc_get_product( $id ) ? get_permalink( $id ) : home_url( '/materialy/' );
		return gk_nl_utm( $u, $kod );
	};
	$a = array( 'powod' => gk_nl_powod( $k ), 'uwaga_ikona' => '' );

	switch ( $kod ) {
		case 'P0':
			if ( GK_NL_ZRODLO_S1S === $k['zrodlo'] ) {
				return array( 'Potwierdź i pobierz Strategię na 1 stronie', array(
					'preheader'   => 'Jedno kliknięcie i szablon jest Twój. Za darmo.',
					'nadtytul'    => 'Ostatni krok',
					'tytul'       => 'Potwierdź zapis',
					'akapity'     => array( gk_nl_cz( $k ) . ' Kliknij przycisk, żeby potwierdzić adres. Zaraz potem wyślę Ci szablon <b>Strategia na 1 stronie</b> i instrukcję, jak wypełnić go w 30 minut.' ),
					'cta'         => array( 'Potwierdzam i pobieram', $d['url_potwierdz'] ),
					'uwaga'       => 'Nie zapisujesz się? Zignoruj tę wiadomość. Bez potwierdzenia nie wyślę nic więcej. Link działa przez 7 dni.',
					'uwaga_ikona' => '🔒',
					'powod'       => 'Dostajesz tego maila, bo ktoś podał ten adres przy pobieraniu Strategii na 1 stronie z guliwera4.pl.',
				) );
			}
			return array( 'Potwierdź zapis i odbierz pakiet', array(
				'preheader'   => 'Jedno kliknięcie i Pakiet startowy jest Twój.',
				'nadtytul'    => 'Ostatni krok',
				'tytul'       => 'Potwierdź zapis',
				'akapity'     => array(
					gk_nl_cz( $k ) . ' Kliknij przycisk, żeby potwierdzić zapis na newsletter Guliwera 4. Zaraz potem wyślę Ci <b>Pakiet startowy Kierunek Zysk</b>: kalkulator zysku, przykład strategii na 1 stronie i przegląd miesiąca w 15 minut.',
				),
				'cta'         => array( 'Potwierdzam i odbieram pakiet', $d['url_potwierdz'] ),
				'uwaga'       => 'Nie zapisujesz się? Zignoruj tę wiadomość. Bez potwierdzenia nie wyślę nic więcej. Link działa przez 7 dni.',
				'uwaga_ikona' => '🔒',
				'powod'       => 'Dostajesz tego maila, bo ktoś podał ten adres przy zapisie na newsletter Guliwera 4.',
			) );

		case 'W1':
			$a += array(
				'preheader' => 'Kalkulator zysku, przykład strategii na 1 stronie i przegląd miesiąca w 15 minut.',
				'nadtytul'  => 'Pakiet startowy Kierunek Zysk',
				'tytul'     => 'Twój Pakiet startowy jest tutaj',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Tu Angelika z Guliwera 4. Dziękuję za zapis. Obiecany pakiet jest pod przyciskiem, a w środku są 3 pliki:',
				),
				'lista'     => array(
					'<b>Kalkulator zysku</b>: wpisz cenę i koszty, a zobaczysz, ile musisz sprzedać, żeby wyjść na plus.',
					'<b>Strategia na 1 stronie</b>: wypełniony przykład, żeby zobaczyć, jak wygląda gotowa strategia.',
					'<b>Przegląd miesiąca w 15 minut</b>: 7 pytań na ostatni piątek miesiąca.',
				),
				'po'        => gk_nl_p( 'Zacznij od kalkulatora. To 10 minut i zwykle pierwsze „aha” przy marży.' ),
				'cta'       => array( 'Pobierz Pakiet startowy', $pakiet ),
				'pod'       => gk_nl_p( 'Wolisz zacząć od nauki? W Akademii Guliwera czeka lekcja na 5 minut (Wafel już się rozgrzewa): ' . gk_nl_link( ! empty( $d['ma_konto'] ) ? 'Otwórz Akademię' : 'Załóż darmowe konto w Akademii', $akad ) . '.' )
					. gk_nl_p( 'Co dalej: przez 2 tygodnie dostaniesz ode mnie kilka krótkich maili z jedną lekcją albo narzędziem w każdym. Do tego co czwartek newsletter: wpis tygodnia, ćwiczenie i produkt tygodnia.', 'color:#7A6580;font-size:15px;' ),
				'tekst_pod' => 'Akademia Guliwera: ' . $akad,
			);
			return array( 'Twój Pakiet startowy jest tutaj', $a );

		case 'W2':
			if ( ! empty( $d['kupil_strategia'] ) ) { return array( '', array() ); }
			$a += array(
				'preheader' => '5 pól, które wystarczą, żeby wiedzieć, na co mówisz „nie”.',
				'nadtytul'  => 'Lekcja 1 z 5',
				'tytul'     => 'Jedna kartka zamiast 40 slajdów',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Większość strategii, które widziałam w firmach, ma 40 slajdów i nikt ich nie czyta po tygodniu. Dobra strategia mieści się na jednej kartce i odpowiada na 5 pytań:',
				),
				'lista'     => array(
					'<b>Dokąd idziemy</b>: cel na rok, liczbą.',
					'<b>Gdzie gramy</b>: klienci, produkty, kanały.',
					'<b>Czym wygrywamy</b>: dlaczego ktoś wybierze właśnie Ciebie.',
					'<b>Czego NIE robimy</b>: najtrudniejsze pole.',
					'<b>Po czym poznamy postęp</b>: 3–5 liczb.',
				),
				'po'        => gk_nl_p( 'Zajrzyj do przykładu z Pakietu startowego i spróbuj wypełnić tylko jedno pole: „czego nie robimy”. To 10 minut, a porządkuje pół kalendarza.' )
					. gk_nl_p( 'Jeśli chcesz zrobić to porządnie dla swojej firmy, pełny szablon <b>Strategia na 1 stronie</b> z instrukcją możesz pobrać za darmo.' ),
				'cta'       => array( 'Pobierz darmowy szablon', gk_nl_utm( gk_nl_url( 'url_s1s' ), $kod ) ),
				'pod'       => gk_nl_ps( 'W Akademii jest lekcja o MECE: jak dzielić problem na części, żeby nic nie zgubić. ' . gk_nl_link( 'Otwórz lekcję', $akad ) ),
				'tekst_pod' => 'P.S. Lekcja o MECE w Akademii: ' . $akad,
			);
			return array( 'Jedna kartka zamiast 40 slajdów', $a );

		case 'W3':
			$stan = (int) $d['lekcje'] > 0
				? 'Masz za sobą <b>' . (int) $d['lekcje'] . ' ' . gk_nl_lekcji( (int) $d['lekcje'] ) . '</b>, a Twoja seria to <b>' . (int) $d['seria'] . ' ' . gk_nl_dni( (int) $d['seria'] ) . '</b>. Wafel jest dumny.'
				: 'Twoja pierwsza lekcja nadal czeka. Zajmie mniej czasu niż kawa.';
			$a += array(
				'preheader' => 'Mały nawyk, duży efekt w skali roku. Plus jak działa rabat za naukę.',
				'nadtytul'  => 'Lekcja 2 z 5',
				'tytul'     => '5 minut dziennie. Policzyłam, ile to daje',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' 5 minut dziennie to ok. 30 godzin nauki w roku. Tyle co dwa porządne szkolenia, tylko bez wyjazdu i bez slajdów.',
					$stan,
				),
				'po'        => gk_ml_ramka( '<b>Jak działa rabat za naukę?</b><br>Za regularną naukę Akademia daje kupon na materiały Kierunek Zysk. Im więcej lekcji i aktywnych dni w ostatnich 4 tygodniach, tym wyższy rabat: w darmowych działach do ok. 7%, z Akademią Pro do 30%.', '#EDE5FB' )
					. gk_nl_p( 'Wskazówka: ustaw lekcję na stałą porę, np. zaraz po pierwszej kawie. Aplikację dodasz do ekranu telefonu jak zwykłą apkę.' ),
				'cta'       => array( 'Otwórz dzisiejszą lekcję', $akad ),
			);
			return array( '5 minut dziennie. Policzyłam, ile to daje', $a );

		case 'W4':
			$a += array(
				'preheader' => 'Jedno równanie, które warto znać na pamięć. Kalkulator zrobi resztę.',
				'nadtytul'  => 'Lekcja 3 z 5',
				'tytul'     => 'Ile musisz sprzedać, żeby wyjść na zero?',
				'akapity'   => array( gk_nl_cz( $k ) . ' Dziś jedno równanie:' ),
				'po'        => gk_ml_ramka( '<b style="font-size:17px;">Próg rentowności = koszty stałe ÷ (cena − koszt zmienny na sztukę)</b>', '#FFEFC7' )
					. gk_nl_p( 'Przykład: koszty stałe 6 000 zł miesięcznie, usługa za 300 zł, koszt zmienny 100 zł. 6 000 ÷ 200 = <b>30 usług miesięcznie</b>, żeby wyjść na zero. Każda kolejna to już zysk.' )
					. gk_nl_p( 'Najczęstszy błąd: liczenie od przychodu, a nie od marży. Przy marży 20% obniżka ceny o 10% oznacza, że trzeba sprzedać <b>dwa razy więcej</b>, żeby zarobić tyle samo.' )
					. gk_nl_p( 'Wpisz swoje liczby do kalkulatora z Pakietu startowego. Jeśli wynik Cię zaskoczy, odpisz: chętnie zobaczę, co wyszło (anonimowo, bez nazw).' ),
				'cta'       => array( 'Otwórz kalkulator zysku', $pakiet ),
				'pod'       => empty( $d['kupil_pakiet'] ) ? gk_nl_ps( 'W Pakiecie Kierunek Zysk jest Przewodnik, który rozkłada to na czynniki pierwsze. Więcej za 2 dni.' ) : '',
			);
			return array( 'Ile musisz sprzedać, żeby wyjść na zero?', $a );

		case 'W5':
			if ( ! empty( $d['kupil_pakiet'] ) ) { return array( '', array() ); }
			$kupon = ! empty( $d['kupon_kod'] ) && (int) $d['kupon_do'] > time()
				? gk_ml_ramka( '🎟️ Masz aktywny kupon z Akademii <b>' . gk_ml_esc( $d['kupon_kod'] ) . '</b> (−' . (int) $d['kupon_proc'] . '%) do ' . gk_ml_esc( wp_date( 'j.m.Y', (int) $d['kupon_do'] ) ) . '. Działa także na Pakiet.', '#FFEFC7' ) : '';
			$a += array(
				'preheader' => 'Przewodnik, Strategia na 1 stronie, Planer 90 dni, Skrypty, Audyt i Dziennik decyzji.',
				'nadtytul'  => 'Lekcja 4 z 5 · oferta',
				'tytul'     => 'Co jest w Pakiecie Kierunek Zysk',
				'akapity'   => array( gk_nl_cz( $k ) . ' Pakiet łączy wszystkie materiały Kierunek Zysk, które prowadzą od liczb do planu:' ),
				'lista'     => array( 'Przewodnik Kierunek Zysk (147 zł)', 'Strategia na 1 stronie (39 zł)', 'Planer 90 dni (59 zł)', 'Skrypty i szablony sprzedażowe (79 zł)', 'Audyt (59 zł)', 'Dziennik decyzji (49 zł)' ),
				'po'        => gk_nl_p( 'Osobno to 432 zł, w Pakiecie <b>297 zł</b>, czyli 135 zł mniej.' )
					. gk_nl_p( '<b>Dla kogo:</b> właściciele małych firm, osoby na jednoosobowej działalności i młodzi managerowie, którzy chcą mieć plan na papierze, a nie w głowie.' )
					. gk_nl_p( '<b>Dla kogo nie:</b> jeśli w firmie działa już dział strategii i roczny proces planowania. Wtedy Pakiet niewiele doda.' ) . $kupon,
				'cta'       => array( 'Zobacz Pakiet', $sklep( 67 ) ),
			);
			return array( 'Co jest w Pakiecie Kierunek Zysk', $a );

		case 'W6':
			$tematy = array( 'ceny' => 'ceny i marża', 'plan' => 'plan na rok', 'sprzedaz' => 'sprzedaż', 'zespol' => 'zespół', 'czas' => 'czas i priorytety' );
			$linki  = array();
			foreach ( $tematy as $t => $et ) { $linki[] = gk_nl_link( $et, add_query_arg( array( 'gk_nl_temat' => $t, 't' => $k['token'] ), home_url( '/' ) ) ); }
			$a += array(
				'preheader' => 'Czytam każdą odpowiedź. Z nich powstają kolejne lekcje.',
				'nadtytul'  => 'Lekcja 5 z 5',
				'tytul'     => 'Z czym teraz walczysz w firmie?',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Mam do Ciebie jedno pytanie: z czym teraz najbardziej walczysz w swojej firmie albo zespole?',
					'<b>Odpisz na tego maila jednym zdaniem.</b> Czytam każdą odpowiedź. Najczęstsze tematy zamieniam w lekcje w Akademii i w wydania newslettera.',
					'Wolisz kliknąć? ' . implode( ' · ', $linki ),
				),
				'tekst_po'  => 'Odpisz na tego maila jednym zdaniem.',
			);
			return array( 'Jedno pytanie (odpisz jednym zdaniem)', $a );

		case 'W7':
			$akad_stan = ! empty( $d['darmowe_ok'] )
				? 'Masz za sobą darmowe działy Akademii. Kolejne działy (finanse, metryki, zespół) są w Akademii Pro.'
				: 'Do końca darmowych działów Akademii zostało Ci ' . (int) $d['darmowe_zostalo'] . ' ' . gk_nl_lekcji( (int) $d['darmowe_zostalo'] ) . '.';
			$a += array(
				'preheader' => 'Newsletter co tydzień w czwartek. Częstotliwość zmienisz jednym kliknięciem.',
				'nadtytul'  => 'Co dalej',
				'tytul'     => 'Dziękuję za te 2 tygodnie',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Od teraz piszę raz w tygodniu, w czwartek rano: wpis tygodnia z bloga, krótkie ćwiczenie na 10 minut i produkt tygodnia, zawsze oznaczony jako oferta.',
					$akad_stan,
					'Chcesz rzadziej? Ustaw „raz w miesiącu” albo „tylko Akademia, bez ofert”.',
				),
				'cta'       => array( 'Ustaw, jak często piszę', add_query_arg( 'gk_nl_pref', $k['token'], home_url( '/' ) ) ),
				'cta2'      => array( 'Otwórz Akademię', $akad ),
			);
			return array( 'Co dalej (i jak często będę pisać)', $a );

		case 'L1':
			$plik = function_exists( 'gk_nl_opcje' ) && gk_nl_opcje()['plik_s1s'] ? gk_nl_opcje()['plik_s1s'] : add_query_arg( 'gk_nl_pakiet', $k['token'], home_url( '/' ) );
			$a += array(
				'preheader' => 'Plik jest pod przyciskiem. Niżej plan na 30 minut, minuta po minucie.',
				'nadtytul'  => 'Strategia na 1 stronie · 1 z 5',
				'tytul'     => 'Twoja Strategia na 1 stronie',
				'akapity'   => array( gk_nl_cz( $k ) . ' Tu Angelika z Guliwera 4. Szablon jest pod przyciskiem. Zanim go otworzysz, zarezerwuj 30 minut i telefon na tryb samolotowy. Tak wypełnisz go za jednym podejściem:' ),
				'lista'     => array(
					'<b>Minuty 0–5: cel na 2027, liczbą.</b> Nie „rozwój firmy”, tylko np. „1,2 mln zł przychodu przy 25% marży”.',
					'<b>Minuty 5–15: gdzie gramy i czym wygrywamy.</b> Dla kogo pracujesz i dlaczego ktoś wybiera Ciebie, a nie konkurencję. Jedno zdanie na pole.',
					'<b>Minuty 15–20: czego NIE robimy.</b> Wypisz 3 rzeczy, z których rezygnujesz. To pole robi najwięcej porządku w kalendarzu.',
					'<b>Minuty 20–30: 3 liczby i 3 priorytety.</b> Liczby, które sprawdzasz co miesiąc, i 3 rzeczy na pierwszy kwartał.',
				),
				'cta'       => array( 'Pobierz Strategię na 1 stronie', gk_nl_utm( $plik, $kod ) ),
				'pod'       => gk_nl_p( 'Nie musi być idealnie. Wersja „na brudno” dziś jest więcej warta niż idealna w lutym. Przez najbliższe 10 dni wyślę Ci jeszcze 4 krótkie maile: o jednej liczbie, przykładzie z liczbami i najczęstszym błędzie w planie na rok.', 'color:#7A6580;font-size:15px;' ),
			);
			return array( 'Twoja Strategia na 1 stronie (+ plan na 30 min)', $a );

		case 'L2':
			$a += array(
				'preheader' => 'Narzut 50% to nie marża 50%. Różnica potrafi zjeść cały zysk.',
				'nadtytul'  => 'Strategia na 1 stronie · 2 z 5',
				'tytul'     => 'Jedna liczba, którą większość firm liczy źle',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Najczęściej mylona liczba w małych firmach to <b>marża</b>. Mylimy ją z narzutem.',
				),
				'po'        => gk_ml_ramka( '<b>Przykład:</b> kupujesz za 100 zł, sprzedajesz za 150 zł.<br>Narzut: 50 zł ÷ 100 zł = <b>50%</b>.<br>Marża: 50 zł ÷ 150 zł = <b>33%</b>.', '#FFEFC7' )
					. gk_nl_p( 'Brzmi jak detal, ale ma skutki. Jeśli planujesz „marżę 50%”, a liczysz narzut, Twój plan zakłada o jedną trzecią więcej pieniędzy, niż naprawdę zostaje. A rabat 10% przy marży 33% zabiera prawie jedną trzecią zysku z każdej sprzedaży.' )
					. gk_nl_p( '<b>Zadanie na dziś (5 minut):</b> wpisz w Strategii na 1 stronie, w polu z liczbami, swoją marżę liczoną od ceny sprzedaży. Jeśli wyjdzie inaczej, niż myślisz, odpisz mi. Chętnie zobaczę (anonimowo).' ),
			);
			return array( 'Jedna liczba, którą większość firm liczy źle', $a );

		case 'L3':
			$a += array(
				'preheader' => 'Mniej klientów, wyższa cena, więcej zysku. Przykład krok po kroku.',
				'nadtytul'  => 'Strategia na 1 stronie · 3 z 5',
				'tytul'     => 'Przykład z liczbami: mniej pracy, więcej zysku',
				'akapity'   => array( gk_nl_cz( $k ) . ' Pokażę Ci, jak jedna kartka zmienia liczby. To przykład modelowy (firma wymyślona, liczby typowe dla usług), ale dokładnie tak liczymy na sesjach.' ),
				'po'        => gk_ml_ramka( '<b>Studio szkoleń, 3 osoby.</b> Przychód 60 tys. zł miesięcznie, 40 zleceń po 1 500 zł, marża 20%: zostaje <b>12 tys. zł</b>.', '#EDE5FB' )
					. gk_nl_p( 'W polu „czego NIE robimy” właścicielka wpisała: małe zlecenia poniżej 1 000 zł, które zajmują tyle samo czasu co duże. Przeszła na pakiety po 2 500 zł i przyjmuje 26 zleceń miesięcznie.' )
					. gk_ml_ramka( '<b>Po zmianie:</b> 26 × 2 500 zł = 65 tys. zł przychodu, marża 30% (mniej podróży i przygotowań): zostaje <b>19,5 tys. zł</b>. To o 7,5 tys. zł więcej przy 14 zleceniach mniej.', '#FFEFC7' )
					. gk_nl_p( 'Klucz nie leży w „więcej sprzedawać”, tylko w decyzji, czego nie robić. Ta decyzja mieści się w jednym polu Strategii na 1 stronie.' ),
				'cta'       => array( 'Wracam do mojej Strategii', gk_nl_utm( function_exists( 'gk_nl_opcje' ) && gk_nl_opcje()['plik_s1s'] ? gk_nl_opcje()['plik_s1s'] : gk_nl_url( 'url_s1s' ), $kod ) ),
			);
			return array( 'Przykład z liczbami: 14 zleceń mniej, +7,5 tys. zł', $a );

		case 'L4':
			$a += array(
				'preheader' => 'Lista 12 celów to nie plan. Plan to 3 priorytety i 1 rezygnacja.',
				'nadtytul'  => 'Strategia na 1 stronie · 4 z 5',
				'tytul'     => 'Najczęstszy błąd w planie na rok',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Najczęstszy błąd, który widzę w planach na nowy rok: <b>plan bez rezygnacji</b>. Dwanaście celów, nowe kanały, nowy produkt, a z niczego nie rezygnujemy. W marcu kalendarz jest pełny, a żaden cel nie idzie do przodu.',
					'Dobry plan na 2027 ma trzy cechy:',
				),
				'lista'     => array(
					'<b>3 priorytety</b> na kwartał, nie 12 na rok.',
					'<b>1 rzecz, z której rezygnujesz</b>, żeby zrobić miejsce na priorytety.',
					'<b>1 liczbę tygodniową</b>, którą sprawdzasz co piątek przez 10 minut.',
				),
				'po'        => gk_nl_p( 'Sprawdź swoją Strategię na 1 stronie: czy pole „czego NIE robimy” jest wypełnione? Jeśli jest puste, to najlepsze 10 minut, jakie możesz dziś zainwestować w 2027.' ),
			);
			return array( 'Najczęstszy błąd w planie na rok', $a );

		case 'L5':
			$sesja = gk_nl_utm( gk_nl_url( 'url_sesja' ), $kod );
			$a += array(
				'preheader' => 'Sesja 60 minut albo warsztat dla zespołu. Zaczynamy od Twojej kartki.',
				'nadtytul'  => 'Strategia na 1 stronie · 5 z 5 · oferta',
				'tytul'     => 'Przejdźmy przez Twój plan razem',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' To ostatni mail z tej serii. Jeśli Twoja Strategia na 1 stronie jest wypełniona choć w połowie, możemy w godzinę zamienić ją w plan na 2027 z liczbami: na czym zarabiasz, co zmienić i od czego zacząć w styczniu.',
				),
				'po'        => gk_ml_ramka( '<b>Sesja strategiczna 60 minut</b> (online albo w Lublinie): 1 200 zł netto. Dla jednej osoby: właścicielki, właściciela, osoby zarządzającej.<br><br><b>Warsztat dla firmy</b>: 4 900 albo 8 900 zł netto, zależnie od zakresu. Dla zespołu, który ma wyjść z jednym planem na 2027.', '#FFF6EE' )
					. gk_nl_p( 'Najprościej: <b>odpisz na tego maila słowem PLAN</b> i jednym zdaniem napisz, czego dotyczy Twoja firma. Odpowiem osobiście i zaproponuję termin.' ),
				'cta'       => array( 'Umów sesję strategiczną', $sesja ),
				'pod'       => gk_nl_p( 'Wolisz na razie samodzielnie? Od przyszłego czwartku dostaniesz newsletter: jedna lekcja, jedno ćwiczenie, raz w tygodniu.', 'color:#7A6580;font-size:15px;' ),
				'tekst_po'  => 'Odpisz na tego maila słowem PLAN.',
			);
			return array( 'Przejdźmy przez Twój plan na 2027 razem', $a );

		case 'Z1':
		case 'Z1b':
			if ( ! empty( $d['pro'] ) ) { return array( '', array() ); }
			$pro = ! empty( $d['url_pro'] ) ? $d['url_pro'] : $akad;
			$a  += array(
				'preheader' => 'Kolejne działy: finanse, metryki, zespół. Akademia Pro na 12 miesięcy.',
				'nadtytul'  => 'Akademia Guliwera',
				'tytul'     => 'Z1' === $kod ? 'Darmowe działy ukończone!' : 'Akademia Pro: przypomnienie',
				'akapity'   => array(
					'Z1' === $kod
						? gk_nl_cz( $k ) . ' Gratulacje: darmowe działy Akademii masz za sobą. To <b>' . (int) $d['lekcje'] . ' ' . gk_nl_lekcji( (int) $d['lekcje'] ) . '</b>.'
						: gk_nl_cz( $k ) . ' Krótko, bo obiecałam nie naciskać: Akademia Pro dalej czeka.',
					'Akademia Pro odblokowuje wszystkie kolejne działy i nowe lekcje dodawane w ciągu roku, zdejmuje limit serc i daje certyfikat ukończenia. Lekcje z Pro liczą się też do rabatu na materiały (do 30% zamiast ok. 7%).',
					'<b>249 zł za 12 miesięcy</b>, czyli ok. 68 gr dziennie za 5 minut nauki.',
				),
				'cta'       => array( 'Odblokuj Akademię Pro', gk_nl_utm( $pro, $kod ) ),
			);
			return array( 'Z1' === $kod ? 'Ukończone 2 działy Akademii. Co dalej?' : 'Akademia Pro: ostatnie przypomnienie', $a );

		case 'Z2_7':
		case 'Z2_30':
			$n  = 'Z2_7' === $kod ? 7 : 30;
			$a += array(
				'preheader' => $n . ' dni nauki z rzędu. Krótka gratulacja, bez oferty.',
				'nadtytul'  => 'Seria ' . $n . ' dni',
				'tytul'     => $n . ' dni z rzędu. Szacun!',
				'akapity'   => array( gk_nl_cz( $k ) . ' ' . $n . ' dni nauki z rzędu. Wafel zrobił z tej okazji taniec, którego nie pokażemy. Jutro dzień ' . ( $n + 1 ) . '?' ),
				'cta'       => array( 'Otwórz lekcję', $akad ),
			);
			return array( $n . ' dni z rzędu. Szacun!', $a );

		case 'Z3':
			$a += array(
				'preheader' => 'Wafel leży przy drzwiach. 5 minut i seria wraca.',
				'nadtytul'  => 'Akademia Guliwera',
				'tytul'     => 'Wafel czeka na Ciebie',
				'akapity'   => array( gk_nl_cz( $k ) . ' Od kilku dni nie było lekcji, a Wafel leży przy drzwiach i nasłuchuje. Bez wyrzutów: przerwy się zdarzają.' ),
				'po'        => gk_nl_wafel( 'czeka', 'Wafel leży i czeka' )
					. gk_nl_p( 'Najtrudniejsza jest pierwsza lekcja po przerwie, więc zrób dziś tylko jedną. To 5 minut.' )
					. gk_nl_p( 'Rabat za naukę liczy aktywne dni z ostatnich 4 tygodni, więc po przerwie trochę spada. Wraca, gdy wracasz Ty.', 'color:#7A6580;font-size:15px;' ),
				'cta'       => array( 'Wracam do lekcji', $akad ),
			);
			return array( 'Wafel czeka na Ciebie (5 minut wystarczy)', $a );

		case 'Z4':
			$a += array(
				'preheader' => 'Obudzisz go jedną lekcją? Bez presji, możesz też zmienić, jak często piszę.',
				'nadtytul'  => 'Akademia Guliwera',
				'tytul'     => 'Wafel zasnął z tęsknoty…',
				'akapity'   => array( gk_nl_cz( $k ) . ' Tydzień bez lekcji i Wafel w końcu zasnął. Obudzisz go jedną krótką lekcją?' ),
				'po'        => gk_nl_wafel( 'spi', 'Wafel śpi' )
					. gk_nl_p( 'A jeśli to nie jest dobry moment na naukę: zostań przy czwartkowym newsletterze albo ' . gk_nl_link( 'wybierz „raz w miesiącu”', add_query_arg( 'gk_nl_pref', $k['token'], home_url( '/' ) ) ) . '. To ostatnie przypomnienie o tej przerwie.' ),
				'cta'       => array( 'Budzę Wafla', $akad ),
			);
			return array( 'Wafel zasnął z tęsknoty…', $a );

		case 'Z5':
			if ( empty( $d['kupon_kod'] ) ) { return array( '', array() ); }
			$a += array(
				'preheader' => 'Kod ' . $d['kupon_kod'] . ' działa do ' . wp_date( 'j.m.Y, H:i', (int) $d['kupon_do'] ) . '.',
				'nadtytul'  => 'Kupon z Akademii',
				'tytul'     => 'Twój kupon wygasa pojutrze',
				'akapity'   => array( gk_nl_cz( $k ) . ' Twój kupon z Akademii <b>' . gk_ml_esc( $d['kupon_kod'] ) . '</b> (−' . (int) $d['kupon_proc'] . '%) działa jeszcze do <b>' . gk_ml_esc( wp_date( 'j.m.Y, H:i', (int) $d['kupon_do'] ) ) . '</b>. Przycisk od razu dodaje go do koszyka.' ),
				'cta'       => array( 'Użyj kuponu', gk_nl_utm( home_url( '/koszyk/?gk_kupon=' . rawurlencode( $d['kupon_kod'] ) ), $kod ) ),
			);
			return array( 'Twój kupon −' . (int) $d['kupon_proc'] . '% wygasa pojutrze', $a );

		case 'Z6a':
			$a += array(
				'preheader' => 'Kolejność pól i najczęstsze błędy.',
				'nadtytul'  => 'Strategia na 1 stronie',
				'tytul'     => 'Jak wypełnić Strategię w 45 minut',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Dziękuję za zakup szablonu Strategia na 1 stronie. Kilka wskazówek, żeby poszło szybko:',
				),
				'lista'     => array( 'Zacznij od pola „czego nie robimy”. Reszta pójdzie łatwiej.', 'Potem cel na rok, liczbą.', 'Na końcu 3–5 liczb, po których poznasz postęp. Mniej znaczy lepiej.', 'Pokaż kartkę jednej zaufanej osobie i zapytaj: „czego tu brakuje?”.' ),
				'cta'       => array( 'Pobierz swój plik', gk_nl_utm( function_exists( 'wc_get_account_endpoint_url' ) ? wc_get_account_endpoint_url( 'downloads' ) : home_url( '/moje-konto/' ), $kod ) ),
			);
			return array( 'Jak wypełnić Strategię w 45 minut', $a );

		case 'Z6b':
			if ( ! empty( $d['kupil_planer'] ) || ! empty( $d['kupil_pakiet'] ) ) { return array( '', array() ); }
			$a += array(
				'preheader' => 'Strategia mówi dokąd. Planer 90 dni mówi, co robisz w tym kwartale.',
				'nadtytul'  => 'Następny krok',
				'tytul'     => 'Ze strategii do planu na 90 dni',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Masz już strategię na jednej kartce. Następny krok to zamienić ją w plan na najbliższe 90 dni: 3 priorytety, zadania na tygodnie i krótki przegląd co piątek.',
					'Do tego służy <b>Planer 90 dni</b> (59 zł).',
				),
				'cta'       => array( 'Zobacz Planer 90 dni', $sklep( 70 ) ),
			);
			return array( 'Następny krok: Planer 90 dni', $a );

		case 'Z6c':
		case 'Z7b':
			$a += array(
				'preheader' => 'Jedno zdanie opinii bardzo mi pomoże.',
				'nadtytul'  => 'Twoja opinia',
				'tytul'     => 'Jak Ci poszło?',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Minęło kilka dni od zakupu. Jak Ci poszło z materiałem? Co było najbardziej przydatne, a czego zabrakło?',
					'<b>Odpisz jednym zdaniem.</b> Czytam wszystko, a za zgodą mogę pokazać Twoją opinię na stronie (bez nazwiska, jeśli wolisz).',
				),
				'tekst_po'  => 'Odpisz na tego maila jednym zdaniem.',
			);
			return array( 'Jak Ci poszło? (jedno zdanie wystarczy)', $a );

		case 'Z7a':
			$a += array(
				'preheader' => 'Kolejność materiałów na 4 tygodnie.',
				'nadtytul'  => 'Pakiet Kierunek Zysk',
				'tytul'     => 'Od czego zacząć w Pakiecie',
				'akapity'   => array( gk_nl_cz( $k ) . ' Dziękuję za zakup Pakietu. Żeby nie utonąć w plikach, proponuję taki plan na 4 tygodnie:' ),
				'lista'     => array( '<b>Tydzień 1:</b> Przewodnik i Audyt: gdzie jesteś dziś.', '<b>Tydzień 2:</b> Strategia na 1 stronie: dokąd idziesz.', '<b>Tydzień 3:</b> Planer 90 dni: co robisz w tym kwartale.', '<b>Tydzień 4:</b> Skrypty i Dziennik decyzji: sprzedaż i nawyk decyzji.' ),
				'cta'       => array( 'Pobierz swoje pliki', gk_nl_utm( function_exists( 'wc_get_account_endpoint_url' ) ? wc_get_account_endpoint_url( 'downloads' ) : home_url( '/moje-konto/' ), $kod ) ),
			);
			return array( 'Od czego zacząć w Pakiecie', $a );

		case 'Z7c':
			$a += array(
				'preheader' => 'Osoby z listy oczekujących dostaną cenę przedsprzedaży.',
				'nadtytul'  => 'Kurs wideo',
				'tytul'     => 'Nagrywam kurs Strategia w 6 tygodni',
				'akapity'   => array(
					gk_nl_cz( $k ) . ' Skoro masz Pakiet, ten temat może Cię zainteresować: nagrywam kurs wideo <b>Strategia w 6 tygodni</b>. Krok po kroku od diagnozy do strategii na 1 stronie i planu 90 dni.',
					'Osoby z listy oczekujących dostaną cenę przedsprzedaży i informację o starcie jako pierwsze.',
				),
				'cta'       => array( 'Zapisz się na listę oczekujących', gk_nl_utm( home_url( '/kurs-strategia/' ), $kod ) ),
			);
			return array( 'Kurs wideo: lista oczekujących', $a );
	}
	return array( '', array() );
}

function gk_nl_lekcji( $n ) { return 1 === $n ? 'lekcja' : ( ( $n % 10 >= 2 && $n % 10 <= 4 && ( $n % 100 < 10 || $n % 100 >= 20 ) ) ? 'lekcje' : 'lekcji' ); }
function gk_nl_dni( $n ) { return 1 === $n ? 'dzień' : 'dni'; }

/** Opisy maili do panelu i podglądu. */
function gk_nl_opisy() {
	return array(
		'P0' => 'Potwierdzenie zapisu (double opt-in)', 'P0s' => 'Potwierdzenie zapisu: darmowa Strategia', 'L1' => 'Strategia 1/5 · dzień 0: plik + 30 minut', 'L2' => 'Strategia 2/5 · dzień 2: marża', 'L3' => 'Strategia 3/5 · dzień 4: przykład z liczbami', 'L4' => 'Strategia 4/5 · dzień 7: błąd w planie', 'L5' => 'Strategia 5/5 · dzień 10: sesja i warsztat', 'W1' => 'Seria · dzień 0: Pakiet startowy', 'W2' => 'Seria · dzień 1: Strategia na 1 stronie (darmowa)',
		'W3' => 'Seria · dzień 3: nawyk i rabat', 'W4' => 'Seria · dzień 6: próg rentowności', 'W5' => 'Seria · dzień 8: Pakiet 297 zł',
		'W6' => 'Seria · dzień 10: pytanie', 'W7' => 'Seria · dzień 14: co dalej', 'Z1' => 'Darmowe działy ukończone → Akademia Pro', 'Z1b' => 'Akademia Pro: przypomnienie po 3 dniach',
		'Z2_7' => 'Seria 7 dni', 'Z2_30' => 'Seria 30 dni', 'Z3' => '3 dni bez lekcji (Wafel czeka)', 'Z4' => '7 dni bez lekcji (Wafel śpi)', 'Z5' => 'Kupon wygasa za 2 dni',
		'Z6a' => 'Po zakupie Strategii · dzień 1', 'Z6b' => 'Po zakupie Strategii · dzień 7: Planer', 'Z6c' => 'Po zakupie Strategii · dzień 14: opinia',
		'Z7a' => 'Po zakupie Pakietu · dzień 2', 'Z7b' => 'Po zakupie Pakietu · dzień 10: opinia', 'Z7c' => 'Po zakupie Pakietu · dzień 21: kurs',
	);
}
