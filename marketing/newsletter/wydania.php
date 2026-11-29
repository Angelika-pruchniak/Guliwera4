<?php
/**
 * Wydania newslettera tygodniowego (czwartek, Mailchimp). Struktura z kalendarza treści (main, marketing/Guliwera4_Kalendarz_tresci_XI2026-I2027.xlsx):
 * 1) wpis tygodnia z bloga, 2) ćwiczenie na 10 minut, 3) produkt tygodnia (jedyny przycisk); Akademia w stopce.
 * Render: php narzedzia/wydanie-newslettera.php 2026-11-26  → marketing/newsletter/2026-11-26.html (do wklejenia w Mailchimp: „Paste in code”) i .txt
 */
return array(
	/* Linki do filmów YouTube: wpisać po publikacji, render podmieni [[YT1]]…[[YT4]]. */
	'_yt' => array( 'YT1' => '', 'YT2' => '', 'YT3' => '', 'YT4' => '' ),
	'2026-11-26' => array(
		'kampania'  => 'black-week-bez-rabatow',
		'temat_a'   => '3 decyzje, które dadzą Ci więcej niż rabat',
		'temat_b'   => 'Black Week bez wyprzedaży? Da się',
		'preheader' => 'Zamiast obniżać ceny: wartość, stali klienci i jedna liczba, którą warto policzyć.',
		'tytul'     => 'Black Week bez wyprzedaży',
		'wstep'     => '*|IF:FNAME|*Cześć, *|FNAME|*!*|ELSE:|*Cześć!*|END:IF|* W tym tygodniu wszyscy obniżają ceny. Zanim zrobisz to samo, policz, ile Cię to kosztuje. Mam dla Ciebie 3 decyzje, które zwykle dają więcej niż rabat.',
		'wpis'      => array(
			'tytul' => 'Black Friday w małej firmie: jak zarobić, nie obniżając cen',
			'url'   => 'https://guliwera4.pl/blog/', // ← podmienić na adres wpisu z 24.11 po publikacji
			'tresc' => array(
				'<b>1. Dodaj wartość zamiast odejmować cenę.</b> Bonus, pakiet albo szybszy termin kosztują Cię mniej niż 20% z każdej sprzedaży.',
				'<b>2. Napisz do tych, którzy już kupili.</b> 10 ostatnich klientów zna Twoją jakość. Krótki mail z propozycją kolejnego kroku działa lepiej niż reklama dla obcych.',
				'<b>3. Policz marżę, zanim dasz rabat.</b> Przy marży 40% obniżka o 20% oznacza, że trzeba sprzedać <b>dwa razy więcej</b>, żeby zarobić tyle samo.',
			),
		),
		'cwiczenie' => array(
			'tytul' => 'Ćwiczenie na 10 minut: rabat czy wartość?',
			'kroki' => array(
				'Otwórz Kalkulator zysku z Pakietu startowego i wpisz cenę oraz koszt swojego najlepiej sprzedającego się produktu albo usługi.',
				'W tabeli „Co jeśli zmienisz cenę?” sprawdź, ile więcej musisz sprzedać przy obniżce o 10% i 20%.',
				'Wypisz 3 rzeczy, które możesz dodać zamiast obniżki (bonus, pakiet, termin, konsultacja). Wybierz jedną i zaproponuj ją klientom w tym tygodniu.',
			),
		),
		'produkt'   => array(
			'nazwa' => 'Pakiet Kierunek Zysk + sesja Q&A w bonusie',
			'cena'  => '297 zł',
			'opis'  => 'Sama stosuję to, o czym piszę: zamiast rabatu dokładam wartość. Kto do 30.11 kupi Pakiet Kierunek Zysk, dostaje miejsce na grupowej sesji online „Plan 2027 – Q&A” (sobota 13.12, 90 minut). Cena bez zmian. <a href="https://guliwera4.pl/produkt/kierunek-zysk-pakiet/?utm_source=newsletter&utm_medium=email&utm_campaign=black-week-bez-rabatow" style="color:#E8512A;font-weight:bold;">Zobacz Pakiet i bonus →</a>',
			'cta'   => 'Przeczytaj cały wpis',
			'url'   => 'https://guliwera4.pl/blog/', // główny przycisk = wpis z 24.11 (podmienić adres po publikacji)
		),
		'ps'        => 'Odpisz jednym zdaniem: obniżasz ceny w tym tygodniu czy nie? Najciekawsze odpowiedzi (anonimowo) pokażę w kolejnym wydaniu.',
	),

	/* ─────────── Grudzień 2026: seria „31 dni do planu na 2027” (marketing/PLAN-TRESCI-GRUDZIEN-2026.md na main) ───────────
	 * Linki do filmów: podmienić [[YT1]]…[[YT4]] po publikacji (niedziele 6, 13, 20, 27.12, 10:00). Dopóki są znaczniki, render ostrzega. */
	'2026-12-03' => array(
		'kampania'  => '31-dni-yt1-zarabianie',
		'temat_a'   => 'Kawa za 18 zł. Ile zostaje kawiarni?',
		'temat_b'   => 'Rozkładam paragon na części',
		'preheader' => 'Mniej, niż myślisz. Kawiarnia, salon i sklep online pod lupą.',
		'tytul'     => 'Kawa za 18 zł. Ile zostaje kawiarni?',
		'wstep'     => '*|IF:FNAME|*Cześć, *|FNAME|*!*|ELSE:|*Cześć!*|END:IF|* Zgadnij: ile kawiarnia zarabia na kawie za 18 zł? Większość osób mówi „z 10 zł”. W pierwszym odcinku serii „31 dni do planu na 2027” rozkładam paragon na części: ziarno, mleko, kubek, czynsz, pensje, prowizja od karty. Liczby to szacunki z publicznych danych, a wynik zaskakuje. To samo robię z salonem fryzjerskim i sklepem online. Oto, czego uczy ten paragon.',
		'et1'       => '1 · Film tygodnia: skrót',
		'wpis'      => array(
			'tytul' => 'Odcinek 1: Rozkładam na części paragon. Kawiarnia, salon i sklep online',
			'url'   => '[[YT1]]',
			'link'  => 'Cały odcinek (20 min) na YouTube, premiera w niedzielę 6.12 o 10:00',
			'tresc' => array(
				'<b>Przychód to nie zysk.</b> 50 tys. zł obrotu przy 20% marży i 8 tys. zł kosztów stałych to 2 tys. zł na rękę, a nie 50.',
				'<b>Narzut 50% to nie marża 50%.</b> Kupujesz za 100, sprzedajesz za 150: marża to 33%.',
				'<b>20% klientów często daje 80% zysku.</b> Reszta potrafi kosztować więcej czasu, niż zostawia pieniędzy.',
				'<b>Zysk to nie gotówka.</b> Faktury z terminem 60 dni potrafią opróżnić konto nawet przy dobrym wyniku.',
			),
		),
		'cwiczenie' => array(
			'tytul' => 'Ćwiczenie na 10 minut: zysk na godzinę',
			'kroki' => array(
				'Wypisz 5 największych klientów albo zleceń z ostatnich 12 miesięcy.',
				'Przy każdym zapisz przychód i szacunkowo, ile godzin zajęła Ci obsługa.',
				'Podziel przychód przez godziny. Porównaj najlepszego i najsłabszego klienta. Różnica bywa kilkukrotna.',
			),
		),
		'et3'       => '3 · Zaproszenie',
		'produkt'   => array(
			'nazwa' => 'Plan na 2027 z liczbami, w jeden dzień',
			'cena'  => '',
			'opis'  => 'Jeśli ćwiczenie pokazało Ci coś, czego się nie spodziewasz, przejdźmy przez liczby razem. Sesja strategiczna 60 minut (1 200 zł netto) albo warsztat dla firmy (4 900 lub 8 900 zł netto, zależnie od zakresu).',
			'cta'   => 'Zobacz sesję i warsztat',
			'url'   => 'https://guliwera4.pl/plan-2027/',
		),
		'ps'        => 'Wolisz zacząć samodzielnie? Napisz PLAN w odpowiedzi na ten mail, a wyślę Ci darmową Strategię na 1 stronie.',
	),
	'2026-12-10' => array(
		'kampania'  => '31-dni-yt2-ceny',
		'temat_a'   => 'Rolex nie robi Black Friday',
		'temat_b'   => 'Rolex bez promocji. A Ty z rabatem?',
		'preheader' => 'Psychologia ceny: czego mała firma może nauczyć się od luksusowych marek.',
		'tytul'     => 'Rolex nie robi Black Friday',
		'wstep'     => '*|IF:FNAME|*Cześć, *|FNAME|*!*|ELSE:|*Cześć!*|END:IF|* Luksusowe marki zegarków nie robią wyprzedaży. Nie dlatego, że nie mogą. Każdy rabat uczy klienta, że „prawdziwa” cena jest niższa, i każe mu czekać na następną promocję. Twoja firma nie jest Rolexem, ale ta sama zasada działa w salonie, kawiarni i w usługach dla firm. W drugim odcinku serii pokazuję, jak.',
		'et1'       => '1 · Film tygodnia: skrót',
		'wpis'      => array(
			'tytul' => 'Odcinek 2: Dlaczego Rolex nie robi promocji, a Ty dajesz rabat?',
			'url'   => '[[YT2]]',
			'link'  => 'Cały odcinek na YouTube, premiera w niedzielę 13.12 o 10:00',
			'po'    => 'Odcinek 1 (paragon z kawiarni) jest już na YouTube: <a href="[[YT1]]" style="color:#E8512A;font-weight:bold;">obejrzyj tutaj</a>.',
			'tresc' => array(
				'<b>Rabat 20% przy marży 50% wymaga 67% większej sprzedaży</b>, żeby zarobić tyle samo. Z każdych 100 zł zostaje Ci 30 zł zamiast 50.',
				'<b>Podwyżka 10% przy marży 40%</b> oznacza, że możesz stracić do 20% klientów i dalej zarobić tyle samo, mając mniej pracy.',
				'<b>Pakiet zamiast rabatu.</b> Daj więcej, nie taniej: bonus kosztuje Cię mniej niż obniżka.',
				'<b>Nie mów „tylko 199 zł”.</b> „Tylko” mówi klientowi, że nie wierzysz w swoją cenę.',
			),
		),
		'cwiczenie' => array(
			'tytul' => 'Ćwiczenie na 10 minut: ile klientów możesz stracić?',
			'kroki' => array(
				'Weź swój najczęściej sprzedawany produkt lub usługę i zapisz cenę oraz koszt jednej sztuki.',
				'Policz marżę teraz i po podwyżce o 10%.',
				'Podziel starą marżę przez nową. Wynik to odsetek klientów, który wystarczy zatrzymać, żeby zarobić tyle samo. Przykład: 40 ÷ 50 = 80%.',
			),
		),
		'et3'       => '3 · Zaproszenie',
		'produkt'   => array(
			'nazwa' => 'Cennik na 2027, policzony',
			'cena'  => '',
			'opis'  => 'Na sesji strategicznej (60 minut, 1 200 zł netto) liczymy Twoje ceny i marże i układamy drabinę oferty na 2027. Dla zespołu: warsztat 4 900 lub 8 900 zł netto.',
			'cta'   => 'Zobacz sesję i warsztat',
			'url'   => 'https://guliwera4.pl/plan-2027/',
		),
		'ps'        => 'Podnosisz ceny od stycznia? Odpisz jednym zdaniem, o ile. Najciekawsze odpowiedzi (anonimowo) pokażę w kolejnym wydaniu.',
	),
	'2026-12-17' => array(
		'kampania'  => '31-dni-yt3-strategia-wybor',
		'temat_a'   => 'Najważniejsze, czego nauczyła mnie korporacja',
		'temat_b'   => 'Strategia to umiejętność mówienia „nie”',
		'preheader' => 'Nie Excel i nie prezentacje. Jedno słowo, które porządkuje firmę na cały rok.',
		'tytul'     => 'Czego nauczyła mnie korporacja',
		'wstep'     => '*|IF:FNAME|*Cześć, *|FNAME|*!*|ELSE:|*Cześć!*|END:IF|* Najcenniejsze, czego nauczyłam się w korporacji, to nie Excel ani prezentacje dla zarządu. To mówienie „nie”. Strategia dużej firmy to w praktyce lista rzeczy, których firma nie robi. W małej firmie działa to tak samo, tylko boli bardziej, bo każde „nie” ma twarz konkretnego klienta. O tym jest trzeci odcinek.',
		'et1'       => '1 · Film tygodnia: skrót',
		'wpis'      => array(
			'tytul' => 'Odcinek 3: Czego nauczyła mnie korporacja o mówieniu „nie”',
			'url'   => '[[YT3]]',
			'link'  => 'Cały odcinek na YouTube, premiera w niedzielę 20.12 o 10:00',
			'po'    => 'Odcinek 2 (Rolex i rabaty) jest już na YouTube: <a href="[[YT2]]" style="color:#E8512A;font-weight:bold;">obejrzyj tutaj</a>.',
			'tresc' => array(
				'<b>Strategia to lista rzeczy, których NIE robisz.</b> Każde „tak” dla nowego projektu to „nie” dla czegoś innego.',
				'<b>Macierz BCG dla małej firmy:</b> gwiazdy rosną i zarabiają, dojne krowy zarabiają bez wzrostu, psy zabierają czas. Psy warto wygaszać.',
				'<b>3 priorytety, nie 10.</b> Dziesięć celów oznacza, że żaden nie dostanie Twojego najlepszego czasu.',
				'<b>Pilne to nie ważne.</b> Gaszenie pożarów wypełnia kalendarz, ale nie posuwa firmy do przodu.',
			),
		),
		'cwiczenie' => array(
			'tytul' => 'Ćwiczenie na 10 minut: Twoja macierz BCG',
			'kroki' => array(
				'Wypisz wszystkie produkty i usługi, które sprzedajesz.',
				'Przy każdym zaznacz: rośnie czy nie rośnie, zarabia czy nie zarabia.',
				'Wybierz jeden „pies” (nie rośnie i nie zarabia), który wygasisz w pierwszym kwartale 2027. Wpisz go w pole „czego NIE robimy” w Strategii na 1 stronie.',
			),
		),
		'et3'       => '3 · Zaproszenie',
		'produkt'   => array(
			'nazwa' => 'Warsztat strategiczny dla firmy',
			'cena'  => '',
			'opis'  => 'Jeśli trudno Ci wybrać, z czego zrezygnować, bo każdy w zespole ma inny pomysł, to jest temat na warsztat: jeden dzień, jeden plan na 2027 i zgoda zespołu. 4 900 lub 8 900 zł netto. Dla jednej osoby: sesja 60 minut, 1 200 zł netto. Terminy na styczeń są jeszcze wolne.',
			'cta'   => 'Zobacz warsztat i terminy',
			'url'   => 'https://guliwera4.pl/plan-2027/',
		),
		'ps'        => 'Z czego rezygnujesz w 2027? Odpisz jednym słowem. Sama zaczynam od jednej rzeczy i napiszę o niej w kolejnym wydaniu.',
	),
	'2026-12-23' => array(
		'kampania'  => '31-dni-yt4-plan-2027',
		'temat_a'   => 'Mój plan na 2027 na jednej kartce',
		'temat_b'   => 'Robię swój plan na 2027 na żywo',
		'preheader' => 'Ze skreśleniami i wahaniami. Zrób go ze mną między świętami.',
		'tytul'     => 'Mój plan na 2027 na jednej kartce',
		'wstep'     => '*|IF:FNAME|*Cześć, *|FNAME|*!*|ELSE:|*Cześć!*|END:IF|* W ostatnim odcinku serii robię coś, czego zwykle nie pokazuję: wypełniam na żywo swoją Strategię na 1 stronie na 2027, ze skreśleniami i wahaniami, bo dobre decyzje rzadko przychodzą od razu. Zrób ją ze mną. Poniżej skrót, a na święta życzę Ci odpoczynku, który też jest częścią strategii.',
		'et1'       => '1 · Film tygodnia: skrót',
		'wpis'      => array(
			'tytul' => 'Odcinek 4: Robię swój plan na 2027 na żywo. Zrób go ze mną',
			'url'   => '[[YT4]]',
			'link'  => 'Cały odcinek na YouTube, premiera w niedzielę 27.12 o 10:00',
			'po'    => 'Odcinek 3 (korporacja i mówienie „nie”) jest już na YouTube: <a href="[[YT3]]" style="color:#E8512A;font-weight:bold;">obejrzyj tutaj</a>.',
			'tresc' => array(
				'<b>Cel z liczbą.</b> „Więcej klientów” to nie cel. „40 klientów po 2 500 zł do czerwca” już tak.',
				'<b>Planuj kwartałami.</b> Rok jest za długi, żeby go dobrze zaplanować. 90 dni da się zobaczyć w całości.',
				'<b>3 liczby na poniedziałek.</b> Przychód tygodnia, liczba rozmów sprzedażowych, gotówka na koncie.',
				'<b>15 minut w piątek.</b> Krótki przegląd tygodnia ratuje więcej planów niż długie spotkania w styczniu.',
			),
		),
		'cwiczenie' => array(
			'tytul' => 'Ćwiczenie na 10 minut (między świętami): 5 liczb 2026',
			'kroki' => array(
				'Zapisz przychód i marżę z 2026 roku (szacunkowo wystarczy).',
				'Zapisz najlepszego klienta i najlepszy produkt roku.',
				'Zapisz średnią liczbę godzin pracy w tygodniu. Te 5 liczb to punkt startu do Strategii na 1 stronie na 2027.',
			),
		),
		'et3'       => '3 · Zaproszenie na styczeń',
		'produkt'   => array(
			'nazwa' => 'Styczeń: plan na 2027 z liczbami',
			'cena'  => '',
			'opis'  => 'Jeśli chcesz zacząć rok z planem sprawdzonym przez kogoś z boku: sesja strategiczna 60 minut (1 200 zł netto) albo warsztat dla zespołu (4 900 lub 8 900 zł netto). Terminy styczniowe na stronie.',
			'cta'   => 'Zarezerwuj termin w styczniu',
			'url'   => 'https://guliwera4.pl/plan-2027/',
		),
		'ps'        => 'Nie masz jeszcze szablonu? Napisz PLAN w odpowiedzi, a wyślę Ci darmową Strategię na 1 stronie. Wesołych świąt!',
	),
);
