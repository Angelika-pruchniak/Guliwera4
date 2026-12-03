#!/usr/bin/env python3
"""Guliwera 4 · generator plików HTML do grafik Instagram (karuzele, nakładki rolek).
Uruchom z katalogu repozytorium:  python3 social/narzedzia/tresci.py
Potem PNG:                         node social/narzedzia/render.js
Treści zmieniaj TUTAJ, nie w wygenerowanych plikach HTML (social/instagram/html/)."""
import os, json, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # social/
OUT = os.path.join(ROOT, 'instagram', 'html')
os.makedirs(OUT, exist_ok=True)
FOTO = '../../../'  # ścieżki zdjęć względem katalogu repozytorium
# TWARZ ANGELIKI: tylko B (prawdziwe zdjęcie), 07 i 09. 05 i 10 – NIE (inna twarz).
# 01, 04, 08 – najwyżej jako kadr klimatyczny bez eksponowania twarzy; 02, 03, 06 – nie używamy.
B = 'brand/zdjecia-angelika/jasne/angelika-portret-bialy.jpg'  # wszystkie zdjęcia po filtrze „G4 jasny”
F07 = 'brand/zdjecia-angelika/jasne/07-portret-boucle.jpg'
F09 = 'brand/zdjecia-angelika/jasne/09-kanapa-bialy-garnitur.jpg'
# Prawdziwe zdjęcia przesłane przez Angelikę (niska rozdzielczość: tylko małe kadry / ramki, do podmiany na oryginały)
ROZ = 'brand/zdjecia-angelika/jasne/rozowy-garnitur.jpg'
CZARNA = 'brand/zdjecia-angelika/jasne/czarna-bluzka-laptop.jpg'
CZERW = 'brand/zdjecia-angelika/jasne/czerwona-sukienka.jpg'
S = 'brand/zdjecia-sesja/'  # zdjęcia 11–16 (już po filtrze „G4 jasny”)
KONIEC_PLAN = dict(reka='policzmy Twoje liczby', tytul='Napisz PLAN', bez_maskotki=True,
                   lead='Wyślę Ci darmowy plan na 2027 na jednej stronie.',
                   przycisk='Napisz PLAN w wiadomości', pod='@angelika.pgaszczyk · Instagram')
WYROZN = 'brand/zdjecia-angelika/jasne/wyroznienie-2023-teraz.jpg'
F08 = 'brand/zdjecia-sesja/08-rozowy-garnitur-paryskie-biuro.jpg'
F01_DETAL = 'brand/zdjecia-sesja/01-biurko-granat.jpg#980,0,1565,1005'  # biurko, laptop, tulipany – bez twarzy
Z = '../../zasoby/'

HEAD = f'''<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>{{t}}</title>
<link rel="stylesheet" href="{Z}styl.css"><style>
html,body{{padding:0;margin:0;background:transparent}}
.marka img{{height:58px}}
.ramka{{margin-top:48px;background:var(--zolty-jasny);border-radius:28px;padding:34px 40px;font-size:32px;line-height:1.42}}
.ramka.lil{{background:var(--liliowy-jasny)}}.ramka.roz{{background:var(--roz-jasny)}}.ramka.brz{{background:var(--brzoskwinia)}}
.liczba{{font-family:var(--naglowek);font-weight:700;color:var(--koral-ciemny);line-height:1}}
.tab{{width:100%;border-collapse:collapse;font-size:38px;margin-top:40px}}
.tab td{{padding:22px 8px;border-bottom:2px solid var(--brzoskwinia)}}.tab td:last-child{{text-align:right;font-family:var(--naglowek);font-weight:700;color:var(--koral-ciemny)}}
.tab tr:first-child td{{font-size:24px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--atrament-60);font-family:var(--tekst)}}
</style></head><body>'''
FOOT = '</body></html>'


def stopka(nr, razem, jasna=False):
    znak = 'znak-g4-bialy.svg' if jasna else 'znak-g4.svg'
    return (f'<div class="stopka"><span class="marka"><img src="{Z}{znak}" alt="">'
            f'<span>@angelika.pgaszczyk</span></span><span>{nr} / {razem}</span></div>')


def okladka(k, razem):
    kolo = k.get('kolo', 'var(--roz-jasny)')
    return f'''<div class="plotno f-ig45 t-krem">
<div class="kolo" style="width:820px;height:820px;background:{kolo};right:-330px;top:-300px"></div>
<div class="portret" style="position:absolute;right:80px;top:130px;width:360px;height:480px;z-index:2;box-shadow:0 30px 60px rgba(58,35,64,.12)">
<img src="{FOTO}{k['foto'].split('#')[0]}" style="object-position:{k.get('pozycja','50% 18%')}"></div>
<div class="pole">
  <span class="pigulka p-granat">{k['pigulka']}</span>
  <p class="h1" style="margin-top:auto;max-width:540px;font-size:{k.get('rozmiar',100)}px">{k['tytul']}</p>
  <p class="lead" style="margin-top:28px;max-width:24ch">{k['lead']}</p>
  <div style="height:50px"></div>
  {stopka(1, razem)}
</div></div>'''


def slajd(s, nr, razem):
    tlo = s.get('tlo', 't-bialy')
    ramka = ''
    if s.get('ramka'):
        ramka = f'<div class="ramka {s.get("ramka_kolor","")}">{s["ramka"]}</div>'
    extra = s.get('extra', '')
    return f'''<div class="plotno f-ig45 {tlo}">
<div class="pole srodek">
  <span class="etykieta" style="color:var(--koral-ciemny)">{s['etykieta']}</span>
  <p class="h2" style="margin-top:24px">{s['tytul']}</p>
  <p class="tekst" style="margin-top:32px;max-width:27ch">{s['tekst']}</p>
  {extra}{ramka}
  {stopka(nr, razem)}
</div></div>'''


def koniec(e, nr, razem):
    return f'''<div class="plotno f-ig45 t-roz">
<div class="kolo" style="width:640px;height:640px;background:rgba(255,255,255,.5);right:-240px;top:-220px"></div>
<div class="pole srodek">
  <span class="reka">{e['reka']}</span>
  <p class="h1" style="margin-top:20px;font-size:86px;max-width:13ch">{e['tytul']}</p>
  <p class="lead" style="margin-top:28px;max-width:24ch">{e['lead']}</p>
  <span class="przycisk" style="margin-top:46px">{e['przycisk']}</span>
  <p class="tekst" style="margin-top:22px;font-size:30px;color:var(--atrament-60)">{e.get('pod','link w bio · guliwera4.pl/aplikacja')}</p>
  {'' if e.get('bez_maskotki') else f'<div style="position:absolute;right:0;bottom:120px;width:300px;height:300px;border-radius:50%;overflow:hidden;background:#FBF1EA;box-shadow:0 18px 40px rgba(0,0,0,.25)"><img src="{Z}wafel-g4-macha.png" alt="Wafel G4" style="width:112%;margin:-2% 0 0 -6%;display:block"></div>'}
  {stopka(nr, razem)}
</div></div>'''


KONIEC_AKADEMIA = dict(
    reka='chcesz to przećwiczyć?',
    tytul='Zacznij za darmo w Akademii',
    lead='Krótkie lekcje strategii i liczb dla małych firm. W telefonie, bez zakładania firmy od nowa.',
    przycisk='Zacznij za darmo')

KARUZELE = {
 'k1-strategia-na-1-stronie': dict(
   okladka=dict(foto=ROZ, pigulka='zapisz na poniedziałek', pozycja='55% 8%',
                tytul='Strategia firmy na <span class="zakres">1 stronie</span>',
                lead='5 pytań, które porządkują więcej niż 40 slajdów. Przesuń →'),
   slajdy=[
    dict(etykieta='pytanie 1', tytul='Dla kogo jesteśmy?',
         tekst='Jedno zdanie o kliencie, któremu pomagasz najlepiej. Nie „wszyscy”. Konkretna osoba z konkretnym problemem.',
         ramka='<b>Przykład:</b> właścicielki małych salonów, które mają pełny grafik, a na koniec miesiąca pusto na koncie.'),
    dict(etykieta='pytanie 2', tytul='Za co naprawdę nam płacą?', tlo='t-krem',
         tekst='Nie za to, co robisz. Za problem, który znika. To jest Twoja obietnica.',
         ramka='<b>Sprawdź:</b> jak klienci opisują Cię znajomym? Ich słowa są lepsze niż slogan.', ramka_kolor='lil'),
    dict(etykieta='pytanie 3', tytul='Na czym zarabiamy najwięcej?',
         tekst='Wypisz produkty i marżę każdego z nich. Zwykle mała część oferty robi większość zysku.',
         ramka='Produkt, który sprzedajesz najczęściej, i ten, który zostawia najwięcej w kieszeni, to często <b>nie ten sam</b> produkt.', ramka_kolor='roz'),
    dict(etykieta='pytanie 4', tytul='Czego NIE robimy?', tlo='t-krem',
         tekst='Strategia to wybór. Lista „nie robimy” chroni Twój czas lepiej niż najładniejszy kalendarz.',
         ramka='<b>Np.:</b> nie bierzemy zleceń poniżej progu opłacalności. Nie otwieramy nowego kanału przed końcem kwartału.'),
    dict(etykieta='pytanie 5', tytul='Jedna liczba na kwartał',
         tekst='Wybierz jeden wskaźnik, który mówi, czy idziesz w dobrą stronę. Sprawdzaj go co tydzień, zawsze tego samego dnia.',
         ramka='<b>Np.:</b> zysk na jednym kliencie, odsetek klientów, którzy wracają, marża brutto.', ramka_kolor='brz'),
   ],
   koniec=KONIEC_AKADEMIA),

 'k2-marza-a-narzut': dict(
   okladka=dict(foto=F09, pigulka='liczby bez stresu', pozycja='45% 20%', kolo='var(--zolty-jasny)',
                tytul='Narzut 50% to nie <span class="zakres">marża 50%</span>', rozmiar=92,
                lead='Najczęstszy błąd w cenniku małej firmy. Przesuń →'),
   slajdy=[
    dict(etykieta='narzut', tytul='Liczysz go od kosztu',
         tekst='Kupujesz albo wytwarzasz za 100 zł. Doliczasz 50% narzutu.',
         extra='<p style="margin-top:40px"><span class="liczba" style="font-size:150px">150 zł</span></p><p class="tekst" style="color:var(--atrament-60)">cena dla klienta</p>'),
    dict(etykieta='marża', tytul='Liczysz ją od ceny', tlo='t-krem',
         tekst='Ze 150 zł zostaje Ci 50 zł. Dzielisz przez cenę, nie przez koszt.',
         extra='<p style="margin-top:40px"><span class="liczba" style="font-size:150px">33%</span></p><p class="tekst" style="color:var(--atrament-60)">50 zł ÷ 150 zł. Nie 50%.</p>'),
    dict(etykieta='dlaczego to boli', tytul='Brakuje prawie 17 zł z każdej stówki',
         tekst='Planujesz koszty firmy przy 50% marży, a masz 33%. Różnica wychodzi dopiero na koncie.',
         ramka='Przy 20 000 zł sprzedaży miesięcznie to ok. <b>3 300 zł</b> mniej, niż zakładał plan.', ramka_kolor='roz'),
    dict(etykieta='ściąga', tytul='Jaki narzut dla jakiej marży?', tlo='t-krem', tekst='Zapisz i wróć przy następnym cenniku.',
         extra='<table class="tab"><tr><td>chcesz marży</td><td>ustaw narzut</td></tr><tr><td>30%</td><td>43%</td></tr><tr><td>40%</td><td>67%</td></tr><tr><td>50%</td><td>100%</td></tr></table>'),
   ],
   koniec=dict(KONIEC_AKADEMIA, lead='W Akademii są lekcje o kosztach, zysku i progu rentowności. 5 minut dziennie.')),

 'k3-trzy-liczby-w-poniedzialek': dict(
   okladka=dict(foto=F07, pigulka='rytuał na poniedziałek', kolo='var(--liliowy-jasny)',
                tytul='3 liczby, które sprawdzam <span class="zakres">co tydzień</span>', rozmiar=92,
                lead='10 minut przy kawie zamiast nerwów na koniec miesiąca. Przesuń →', pozycja='50% 18%'),
   slajdy=[
    dict(etykieta='liczba 1', tytul='Gotówka ÷ koszty stałe',
         tekst='Na ile miesięcy wystarczy pieniędzy na koncie, gdyby sprzedaż stanęła?',
         ramka='Poniżej 3 miesięcy zapala mi się lampka. Wtedy najpierw porządkuję koszty, dopiero potem planuję nowe projekty.'),
    dict(etykieta='liczba 2', tytul='Marża brutto z tygodnia', tlo='t-krem',
         tekst='Nie sam przychód. Ile zostaje po kosztach bezpośrednich: materiałach, prowizjach, podwykonawcach.',
         ramka='Przychód rośnie, a marża spada? To sygnał, że rabaty albo koszty zjadają wzrost.', ramka_kolor='lil'),
    dict(etykieta='liczba 3', tytul='Rozmowy w toku',
         tekst='Ile osób jest teraz „w drodze” do zakupu: zapytania, oferty, umówione rozmowy.',
         ramka='Dzisiejsze rozmowy to sprzedaż za miesiąc. Pusto teraz = trudny miesiąc później.', ramka_kolor='brz'),
    dict(etykieta='jak to robię', tytul='Jedna tabelka, zawsze ten sam dzień', tlo='t-krem',
         tekst='Trzy wiersze, kolumna na każdy tydzień. Patrzę na kierunek, nie na pojedynczy wynik.',
         ramka='Wolisz gotowy szablon? <b>Strategia na 1 stronie</b> (39 zł) ma miejsce na Twoje liczby i cel kwartału.'),
   ],
   koniec=KONIEC_AKADEMIA),

 'k4-nowy-produkt-6-pytan': dict(
   okladka=dict(foto=CZERW, pigulka='zanim wydasz budżet', kolo='var(--brzoskwinia)',
                tytul='Nowy produkt? <span class="zakres">6 pytań</span> przed premierą', rozmiar=90,
                lead='Wprowadzałam produkty na rynek. Te pytania oszczędzają najwięcej. Przesuń →', pozycja='50% 12%'),
   slajdy=[
    dict(etykieta='pytanie 1', tytul='Kto kupi jako pierwszy?', tekst='Wypisz 10 konkretnych osób albo firm. Nie potrafisz? To sygnał, że rynek jest jeszcze mglisty.'),
    dict(etykieta='pytanie 2', tytul='Jaki problem znika?', tlo='t-krem', tekst='Jedno zdanie językiem klienta, nie językiem funkcji.',
         ramka='„Wiem, na czym zarabiam” brzmi lepiej niż „moduł raportów finansowych”.', ramka_kolor='lil'),
    dict(etykieta='pytanie 3', tytul='Ile musi kosztować?', tekst='Policz próg rentowności: ile sztuk musisz sprzedać, żeby pokryć koszty wejścia.',
         ramka='Koszty stałe ÷ (cena − koszt jednostkowy) = liczba sztuk do zera.'),
    dict(etykieta='pytanie 4', tytul='Jak sprawdzę popyt, zanim zbuduję?', tlo='t-krem', tekst='Przedsprzedaż, lista oczekujących, rozmowy z klientami. Pieniądze i konkretne „tak” mówią więcej niż lajki.'),
    dict(etykieta='pytanie 5', tytul='Gdzie klient się o tym dowie?', tekst='Jeden główny kanał na start. Lepiej jeden dobrze niż pięć po trochu.', ramka_kolor='roz',
         ramka='Najtańszy kanał to zwykle ten, w którym już masz uwagę ludzi.'),
    dict(etykieta='pytanie 6', tytul='Po czym poznam, że działa?', tlo='t-krem', tekst='Ustal liczbę i datę przed premierą. Po 30 dniach decyzja: rozwijam, poprawiam albo zamykam.'),
   ],
   koniec=dict(KONIEC_AKADEMIA, reka='zapisz przed premierą',
               lead='Darmowa Akademia: próg rentowności, macierz BCG, priorytety. Krok po kroku.')),
 'k5-plan-na-2027': dict(
   okladka=dict(foto=CZARNA, pigulka='plan na 2027', kolo='var(--liliowy-jasny)',
                tytul='Plan na 2027 w <span class="zakres">5 krokach</span>', rozmiar=96,
                lead='Bez listy 30 postanowień. Jeden wieczór, jedna kartka. Przesuń →', pozycja='50% 15%'),
   slajdy=[
    dict(etykieta='krok 1', tytul='Co w 2026 dało najwięcej?',
         tekst='Zysku, spokoju, radości. Wypisz 3 rzeczy. To Twoje „gwiazdy” na kolejny rok.',
         ramka='<b>Np.:</b> stali klienci, jeden produkt, który sprzedaje się sam, poranki bez maili.'),
    dict(etykieta='krok 2', tytul='Co zabrało najwięcej, a dało najmniej?', tlo='t-krem',
         tekst='Klienci, projekty, kanały. To kandydaci do listy „w 2027 nie robię”.', ramka_kolor='lil',
         ramka='Odpuszczenie jednej rzeczy często daje więcej niż dodanie trzech nowych.'),
    dict(etykieta='krok 3', tytul='Jeden cel na pierwszy kwartał',
         tekst='Nie na cały rok. 90 dni to dość, żeby coś zbudować, i dość krótko, żeby nie odpuścić.',
         ramka='Zapisz go jednym zdaniem z liczbą i datą: „Do 31 marca…”.', ramka_kolor='roz'),
    dict(etykieta='krok 4', tytul='Jedna liczba co tydzień', tlo='t-krem',
         tekst='Wybierz wskaźnik, który mówi, czy idziesz do celu. Sprawdzaj go zawsze tego samego dnia.',
         ramka='<b>Np.:</b> marża brutto, liczba rozmów sprzedażowych, gotówka na 3 miesiące kosztów.'),
    dict(etykieta='krok 5', tytul='Pierwszy krok w styczniu',
         tekst='Co zrobisz w pierwszym tygodniu? Wpisz to do kalendarza teraz, póki masz motywację.', ramka_kolor='brz',
         ramka='Wolisz gotowy szablon? <b>Strategia na 1 stronie</b> (39 zł) i <b>Planer 90 dni</b> (59 zł) prowadzą przez te kroki.'),
   ],
   koniec=dict(KONIEC_AKADEMIA, reka='zacznij rok z planem',
               lead='Darmowe lekcje: priorytety, cele, próg rentowności. Kilka minut dziennie.')),
 'k6-5-pytan-przed-promocja': dict(
   okladka=dict(foto=B, pigulka='black week bez rabatów', kolo='var(--zolty-jasny)',
                tytul='5 pytań przed <span class="zakres">promocją</span>', rozmiar=92,
                lead='Zanim dasz rabat, policz, ile naprawdę zostaje. Przesuń →', pozycja='52% 10%'),
   slajdy=[
    dict(etykieta='pytanie 1', tytul='Ile zostaje mi po rabacie?',
         tekst='Policz zysk na jednej sztuce przed rabatem i po nim.',
         ramka='Cena 100 zł, koszt 60 zł: zostaje <b>40 zł</b>. Rabat 20%: cena 80 zł, zostaje <b>20 zł</b>. Połowa zysku znika.'),
    dict(etykieta='pytanie 2', tytul='Ile muszę sprzedać więcej?', tlo='t-krem',
         tekst='W tym przykładzie, żeby zarobić tyle samo, musisz sprzedać dwa razy więcej.', ramka_kolor='lil',
         ramka='Zysk przed rabatem ÷ zysk po rabacie = ile razy więcej sprzedaży potrzebujesz.'),
    dict(etykieta='pytanie 3', tytul='Kogo przyciągnę?',
         tekst='Nowych klientów czy tych, którzy i tak by kupili?', ramka_kolor='roz',
         ramka='Jeśli głównie stałych, oddajesz im pieniądze, które i tak by zapłacili.'),
    dict(etykieta='pytanie 4', tytul='Co będzie po promocji?', tlo='t-krem',
         tekst='Klienci wrócą po pełnej cenie, czy nauczą się czekać na następny rabat?'),
    dict(etykieta='pytanie 5', tytul='Co zamiast rabatu?',
         tekst='Bonus, pakiet, darmowa dostawa, wcześniejszy dostęp. Wartość rośnie, cena zostaje.', ramka_kolor='brz',
         ramka='<b>Np.:</b> do zakupu dodaj szablon albo krótką konsultację.'),
   ],
   koniec=dict(reka='strategia zamiast promocji', tytul='Policz to na 1 stronie', bez_maskotki=True,
               lead='Strategia na 1 stronie: cel, liczby i decyzje na jednej kartce.',
               przycisk='Strategia na 1 stronie · 39 zł', pod='link w bio · guliwera4.pl/materialy')),

 'k7-podsumowanie-roku': dict(
   okladka=dict(foto='brand/zdjecia-angelika/jasne/wyroznienie-2023.jpg', pigulka='podsumowanie roku', kolo='var(--roz-jasny)',
                tytul='Podsumuj rok <span class="zakres">krok po kroku</span>', rozmiar=94,
                lead='Doceń, co się udało, zanim zaczniesz planować. Przesuń →', pozycja='50% 0%'),
   slajdy=[
    dict(etykieta='krok 1', tytul='Zbierz fakty',
         tekst='Przejrzyj kalendarz, maile i konto. Wypisz 10 rzeczy, które wydarzyły się w tym roku.',
         ramka='Nie oceniaj jeszcze. Najpierw lista.'),
    dict(etykieta='krok 2', tytul='Doceń wygrane', tlo='t-krem',
         tekst='Co się udało? Także małe rzeczy: decyzja, nowy klient, odwaga.', ramka_kolor='roz',
         ramka='Napisz 3 rzeczy, z których jesteś dumna.'),
    dict(etykieta='krok 3', tytul='Spójrz na liczby',
         tekst='Przychód, zysk, gotówka, najlepszy produkt. Porównaj z poprzednim rokiem.', ramka_kolor='lil',
         ramka='Zysk i gotówka to dwie różne rzeczy. Sprawdź obie.'),
    dict(etykieta='krok 4', tytul='Co odpuszczasz?', tlo='t-krem',
         tekst='Co zabrało najwięcej, a dało najmniej? To pierwsza pozycja na liście „w 2027 nie robię”.'),
    dict(etykieta='krok 5', tytul='Jedno zdanie na 2027',
         tekst='Zapisz kierunek jednym zdaniem. Szczegóły zaplanujesz w styczniu.', ramka_kolor='brz',
         ramka='<b>Np.:</b> „W 2027 zarabiam więcej na mniejszej liczbie projektów.”'),
   ],
   koniec=dict(reka='cały proces w jednym pliku', tytul='Podsumowanie roku w PDF', bez_maskotki=True,
               lead='Pytania, tabele i miejsce na liczby. Jeden wieczór i rok jest domknięty.',
               przycisk='Podsumowanie roku · 99 zł', pod='link w bio · guliwera4.pl/materialy')),
 'k8-rabat-to-pozyczka': dict(
   okladka=dict(foto=S + '16c-kanapa-rozowy-komplet.jpg', pigulka='policzmy to', kolo='var(--roz-jasny)',
                tytul='Rabat to <span class="zakres">pożyczka</span> z Twojego zysku', rozmiar=88,
                lead='Policz, zanim dasz −20%. Przesuń →', pozycja='50% 8%'),
   slajdy=[
    dict(etykieta='krok 1', tytul='Produkt za 100 zł', tekst='Koszt: 50 zł. Zostaje Ci 50 zł.',
         ramka='To Twój zysk z jednej sztuki. Zapamiętaj tę liczbę.'),
    dict(etykieta='krok 2', tytul='Rabat 20%', tlo='t-krem', tekst='Cena: 80 zł. Koszt dalej 50 zł. Zostaje 30 zł.', ramka_kolor='roz',
         ramka='Z każdej sztuki oddajesz <b>20 zł zysku</b>, nie 20 zł ceny.'),
    dict(etykieta='krok 3', tytul='Ile musisz sprzedać więcej?', tekst='Żeby zarobić tyle samo: <b>167 sztuk</b> zamiast 100.', ramka_kolor='lil',
         ramka='To <b>+67% sprzedaży</b>. Przy marży 50%. Przy niższej jest gorzej.'),
    dict(etykieta='ściąga', tytul='Rabat a potrzebna sprzedaż', tlo='t-krem', tekst='O ile musi wzrosnąć sprzedaż, żeby zarobić tyle samo:',
         extra='<table class="tab"><tr><td>marża</td><td>rabat 10%</td><td>rabat 20%</td></tr><tr><td>30%</td><td>+50%</td><td>+200%</td></tr><tr><td>40%</td><td>+33%</td><td>+100%</td></tr><tr><td>50%</td><td>+25%</td><td>+67%</td></tr></table>'),
    dict(etykieta='zamiast rabatu', tytul='Daj więcej, nie taniej', tekst='Bonus, pakiet, darmowa dostawa. Wartość rośnie, cena zostaje.', ramka_kolor='brz',
         ramka='Gratis za 10 zł zabiera 10 zł zysku, a nie 20 zł jak rabat 20%.'),
   ],
   koniec=KONIEC_PLAN),

 'k9-kawa-za-18-zl': dict(
   okladka=dict(foto=S + '15a-kanapa-granat-prazki.jpg', pigulka='policzmy to', kolo='var(--zolty-jasny)',
                tytul='Kawa za 18 zł. Ile <span class="zakres">zostaje?</span>', rozmiar=92,
                lead='Rozkładam paragon kawiarni na części. Przesuń →', pozycja='50% 8%'),
   slajdy=[
    dict(etykieta='paragon', tytul='18 zł z VAT', tekst='Odejmij VAT 8% (ok. 1,33 zł). Kawiarni zostaje 16,67 zł netto.',
         ramka='Przykładowa kawiarnia, liczby uproszczone.'),
    dict(etykieta='surowiec', tytul='Kawa, mleko, kubek', tlo='t-krem', tekst='Ok. 35% ceny netto, czyli ok. <b>5,80 zł</b>.', ramka_kolor='lil',
         ramka='To koszty zmienne: rosną razem ze sprzedażą.'),
    dict(etykieta='koszty stałe', tytul='Czynsz, pensje, media', tekst='Na jedną kawę przypada ok. <b>9,20 zł</b>.', ramka_kolor='roz',
         ramka='Płacisz je zawsze, nawet gdy nikt nie przyjdzie.'),
    dict(etykieta='zysk', tytul='Zostaje 1,67 zł', tlo='t-krem', tekst='Czyli ok. 10 gr z każdej złotówki obrotu.',
         extra='<p style="margin-top:40px"><span class="liczba" style="font-size:150px">1,67 zł</span></p>'),
    dict(etykieta='lekcja', tytul='Przychód to nie zysk', tekst='Rozpisz jeden swój produkt tak jak ten paragon. Zobaczysz, na czym naprawdę zarabiasz.', ramka_kolor='brz',
         ramka='Nie wiesz, jak policzyć? Napisz PLAN, pomogę.'),
   ],
   koniec=KONIEC_PLAN),

 'k10-5-liczb-na-koniec-roku': dict(
   okladka=dict(foto=S + '16a-kanapa-blekitny-garnitur.jpg', pigulka='zamykam rok', kolo='var(--liliowy-jasny)',
                tytul='5 liczb, którymi <span class="zakres">zamykam rok</span>', rozmiar=90,
                lead='Zanim zaplanujesz 2027, policz 2026. Przesuń →', pozycja='50% 8%'),
   slajdy=[
    dict(etykieta='liczba 1', tytul='Przychód', tekst='Ile wpłynęło w całym roku i jak to wygląda miesiąc po miesiącu.',
         ramka='Patrz na kierunek, nie tylko na sumę.'),
    dict(etykieta='liczba 2', tytul='Zysk', tlo='t-krem', tekst='Ile zostało po wszystkich kosztach. Nie przychód, nie obrót.', ramka_kolor='lil',
         ramka='Zysk ÷ przychód = ile groszy zostaje z każdej złotówki.'),
    dict(etykieta='liczba 3', tytul='Gotówka', tekst='Na ile miesięcy kosztów stałych wystarczy pieniędzy na koncie?', ramka_kolor='roz',
         ramka='Poniżej 3 miesięcy: najpierw bezpieczeństwo, potem nowe projekty.'),
    dict(etykieta='liczba 4', tytul='Najlepszy produkt', tlo='t-krem', tekst='Nie ten, który sprzedaje się najczęściej. Ten, który zostawia najwięcej zysku.'),
    dict(etykieta='liczba 5', tytul='Najlepszy klient', tekst='Kto dał najwięcej zysku przy najmniejszym wysiłku? Takich szukaj w 2027.', ramka_kolor='brz',
         ramka='Zapisz te 5 liczb na jednej kartce. To start Twojego planu na 2027.'),
   ],
   koniec=KONIEC_PLAN),
}

# Nakładki tekstowe do rolek (przezroczyste PNG 1080×1920; strefy bezpieczne: góra 250 px, dół 340 px)
def nakladka(tekst, styl='dol', maly=''):
    if styl == 'hook':
        return f'''<div class="plotno f-story" style="background:transparent">
<div style="position:absolute;left:80px;right:80px;bottom:400px;z-index:3">
<div style="background:var(--krem);border-radius:36px;padding:44px 50px;box-shadow:0 20px 50px rgba(58,35,64,.18)">
<p class="h1" style="font-size:78px">{tekst}</p>{f'<p class="reka" style="margin:16px 0 0;font-size:56px">{maly}</p>' if maly else ''}</div></div></div>'''
    if styl == 'koniec':
        return f'''<div class="plotno f-story t-krem">
<div class="kolo" style="width:900px;height:900px;background:var(--roz-jasny);right:-380px;top:-300px"></div>
<div class="kolo" style="width:700px;height:700px;background:var(--liliowy-jasny);left:-300px;bottom:-260px"></div>
<div style="position:absolute;left:90px;right:90px;top:360px;z-index:3;display:flex;flex-direction:column">
<span class="reka" style="font-size:64px">{maly}</span>
<p class="h1" style="margin-top:20px;font-size:104px">{tekst}</p>
<p class="lead" style="margin-top:34px;font-size:44px">Akademia Guliwera · krótkie lekcje strategii i liczb</p>
<span class="przycisk" style="margin-top:56px;font-size:42px">link w bio</span>
<img src="{Z}logo-osobiste.svg" style="margin-top:120px;width:760px" alt="">
</div>
<div style="position:absolute;right:70px;bottom:380px;width:320px;height:320px;border-radius:50%;overflow:hidden;background:#FBF1EA;z-index:3"><img src="{Z}wafel-g4-macha.png" alt="Wafel G4" style="width:112%;margin:-2% 0 0 -6%;display:block"></div></div>'''
    return f'''<div class="plotno f-story" style="background:transparent">
<div style="position:absolute;left:80px;right:80px;bottom:400px;z-index:3">
{f'<span class="pigulka p-zolta" style="margin-bottom:18px;font-size:30px">{maly}</span>' if maly else ''}
<div style="background:rgba(255,246,238,.96);border-radius:32px;padding:38px 46px;box-shadow:0 20px 50px rgba(58,35,64,.18)">
<p class="h2" style="font-size:66px">{tekst}</p></div></div></div>'''


ROLKI = {
 'r1-trzy-pytania': [
   (B, 'hook', 'Zanim powiesz „tak” nowemu projektowi…', 'zadaj sobie 3 pytania'),
   (F08, 'dol', 'Czy to przybliża mnie do celu na ten kwartał?', 'pytanie 1'),
   (F09, 'dol', 'Co przestanę robić, żeby to zmieścić?', 'pytanie 2'),
   (F07, 'dol', 'Ile to zarobi i kiedy?', 'pytanie 3'),
   (None, 'koniec', 'Zacznij za darmo', 'zapisz na później'),
 ],
 'r2-etat-i-wlasna-marka': [
   (F09, 'hook', 'Etat + własna marka. Co mi naprawdę pomaga:', 'bez ściemy'),
   (F01_DETAL, 'dol', 'Jeden cel na kwartał. Nie dziesięć.', '1'),
   (B, 'dol', 'Stałe bloki w kalendarzu na własną markę.', '2'),
   (F07, 'dol', 'Produkty cyfrowe zamiast sprzedawania godzin.', '3'),
   (None, 'koniec', 'A co pomaga Tobie?', 'napisz w komentarzu'),
 ],
 'r3-zacznij-za-darmo': [
   (F07, 'hook', 'Strategia i liczby dla małych firm. Po ludzku.', 'cześć, jestem Angelika'),
   (F09, 'dol', 'Krótkie lekcje: kilka minut dziennie w telefonie.', 'Akademia Guliwera'),
   (B, 'dol', 'Zysk, próg rentowności, macierz BCG, priorytety.', 'czego się nauczysz'),
   (F01_DETAL, 'dol', 'Bez żargonu. Z przykładami z małych firm.', 'jak'),
   (None, 'koniec', 'Zacznij za darmo', 'link w bio'),
 ],
}


def zapisz(nazwa, body, tytul):
    with open(os.path.join(OUT, nazwa + '.html'), 'w') as f:
        f.write(HEAD.replace('{t}', html.escape(tytul)) + body + FOOT)


def zdjecie_w_ramce(foto, reka, podpis, tlo='t-krem', kolo='var(--roz-jasny)', szer=640, wys=820, pozycja='50% 15%'):
    return f'''<div class="plotno f-ig45 {tlo}">
<div class="kolo" style="width:760px;height:760px;background:{kolo};right:-300px;top:-260px"></div>
<div class="kolo" style="width:420px;height:420px;background:var(--liliowy-jasny);left:-180px;bottom:80px"></div>
<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%) rotate(-2deg);width:{szer}px;height:{wys}px;background:#fff;padding:22px 22px 0;border-radius:18px;box-shadow:0 30px 60px rgba(58,35,64,.16);z-index:2">
<div style="width:100%;height:calc(100% - 22px);overflow:hidden;border-radius:10px"><img src="{FOTO}{foto}" style="width:100%;height:100%;object-fit:cover;object-position:{pozycja};display:block"></div></div>
<div class="pole" style="--mt:980px">
  <span class="reka" style="text-align:center;align-self:center;font-size:60px">{reka}</span>
  <p class="lead" style="text-align:center;align-self:center;margin-top:10px;font-size:34px">{podpis}</p>
  <div class="stopka"><span class="marka"><img src="{Z}znak-g4.svg" alt=""><span>@angelika.pgaszczyk</span></span><span>guliwera4.pl</span></div>
</div></div>'''


POJEDYNCZE = {
 'p19-zdjecie-mowie-nie': zdjecie_w_ramce(S + '15c-kanapa-butelkowa-zielen.jpg', 'mówię „nie”', 'co odpuszczam w grudniu', pozycja='50% 8%'),
 'p24-zdjecie-wigilia': zdjecie_w_ramce(S + '16b-lustro-szary-komplet.jpg', 'dziękuję za ten rok', 'Wesołych Świąt 🎄'.replace(' 🎄',''), tlo='t-roz', kolo='rgba(255,255,255,.5)', pozycja='50% 10%'),
 'p48-refleksja-grudniowa': zdjecie_w_ramce(F09, 'grudzień to dobry moment,', 'żeby się zatrzymać', tlo='t-krem', kolo='var(--liliowy-jasny)', pozycja='50% 12%'),
 'p07-zdjecie-rozowy': zdjecie_w_ramce(ROZ, 'najdroższe słowo w firmie?', '„Przy okazji”', pozycja='50% 10%'),
 'p-wyroznienie': zdjecie_w_ramce(WYROZN, '2023 → teraz', 'Jestem Kobietą i Sięgam po Więcej', tlo='t-zol', kolo='var(--brzoskwinia)', szer=760, wys=800, pozycja='50% 30%'),
 'p04-cytat-etat': f'''<div class="plotno f-ig45 t-krem">
<div class="kolo" style="width:620px;height:620px;background:var(--roz-jasny);right:-220px;top:-200px"></div>
<div class="kolo" style="width:360px;height:360px;background:var(--liliowy-jasny);left:-140px;bottom:120px"></div>
<div class="pole srodek">
  <span class="reka">etat + własna marka</span>
  <p class="h1" style="margin-top:150px;font-size:92px">„Nie mam wolnej chwili. Mam <span class="zakres">stałe bloki</span> w kalendarzu.”</p>
  <p class="lead" style="margin-top:40px">Dwa poranki w tygodniu traktuję jak spotkanie z najważniejszym klientem.</p>
  <div class="stopka"><span class="marka"><img src="{Z}znak-g4.svg" alt=""><span>@angelika.pgaszczyk</span></span><span>guliwera4.pl</span></div>
</div></div>''',
 'p10-produkt-strategia': f'''<div class="plotno f-ig45 t-brz">
<div class="kolo" style="width:700px;height:700px;background:rgba(255,255,255,.4);right:-260px;top:-240px"></div>
<div class="pole srodek">
  <span class="reka">nie masz czasu na strategię?</span>
  <p class="h1" style="margin-top:20px;font-size:84px;max-width:12ch">Strategia na <span class="zakres">1 stronie</span></p>
  <p class="lead" style="margin-top:24px;max-width:15ch;color:var(--atrament)">Szablon i instrukcja. Jeden wieczór i masz plan.</p>
  <div style="display:flex;align-items:center;gap:28px;margin-top:40px"><span class="przycisk">Link w bio</span><span class="h2" style="font-size:64px">39 zł</span></div>
  <div style="position:absolute;right:-110px;bottom:110px;width:560px;filter:drop-shadow(0 24px 36px rgba(58,35,64,.22))"><img src="{Z}okladka-strategia-na-1-stronie.png" alt="" style="display:block;width:100%;clip-path:polygon(19.4% 10.9%,76.4% 8%,80.6% 88.6%,23.4% 91.6%)"></div>
  <div class="stopka"><span class="marka"><img src="{Z}znak-g4.svg" alt=""><span>@angelika.pgaszczyk</span></span><span>guliwera4.pl/materialy</span></div>
</div></div>''',
 'p-prezent-last-minute': f'''<div class="plotno f-ig45 t-roz">
<div class="kolo" style="width:700px;height:700px;background:rgba(255,255,255,.45);right:-260px;top:-240px"></div>
<div class="pole srodek">
  <span class="reka">prezent na ostatnią chwilę</span>
  <p class="h1" style="margin-top:20px;font-size:82px;max-width:11ch">Plan na 2027 <span class="zakres">w prezencie</span></p>
  <p class="lead" style="margin-top:24px;max-width:14ch;color:var(--atrament)">Dla przedsiębiorczyni w Twoim życiu. Bez kuriera: plik od razu na maila.</p>
  <div style="display:flex;align-items:center;gap:22px;margin-top:40px"><span class="przycisk">Link w bio</span><span class="h2" style="font-size:50px">od 39 zł</span></div>
  <div style="position:absolute;right:-70px;bottom:500px;width:430px;transform:rotate(-6deg);filter:drop-shadow(0 24px 36px rgba(58,35,64,.22))"><img src="{Z}okladka-planer-90-dni.png" alt="" style="display:block;width:100%;clip-path:polygon(19.4% 10.9%,76.4% 8%,80.6% 88.6%,23.4% 91.6%)"></div>
  <div style="position:absolute;right:40px;bottom:130px;width:430px;transform:rotate(5deg);filter:drop-shadow(0 24px 36px rgba(58,35,64,.22))"><img src="{Z}okladka-strategia-na-1-stronie.png" alt="" style="display:block;width:100%;clip-path:polygon(19.4% 10.9%,76.4% 8%,80.6% 88.6%,23.4% 91.6%)"></div>
  <div class="stopka"><span class="marka"><img src="{Z}znak-g4.svg" alt=""><span>@angelika.pgaszczyk</span></span><span>guliwera4.pl/materialy</span></div>
</div></div>''',
}

lista = []
for n, body in POJEDYNCZE.items():
    zapisz(n, body, n); lista.append(dict(n=n, w=1080, h=1350))
for kid, k in KARUZELE.items():
    razem = len(k['slajdy']) + 2
    zapisz(f'{kid}-01', okladka(k['okladka'], razem), kid); lista.append(dict(n=f'{kid}-01', w=1080, h=1350))
    for i, s in enumerate(k['slajdy'], start=2):
        zapisz(f'{kid}-{i:02d}', slajd(s, i, razem), kid); lista.append(dict(n=f'{kid}-{i:02d}', w=1080, h=1350))
    zapisz(f'{kid}-{razem:02d}', koniec(k['koniec'], razem, razem), kid); lista.append(dict(n=f'{kid}-{razem:02d}', w=1080, h=1350))

for rid, sceny in ROLKI.items():
    for i, (foto, styl, tekst, maly) in enumerate(sceny, start=1):
        n = f'{rid}-tekst-{i}'
        zapisz(n, nakladka(tekst, styl, maly), rid)
        lista.append(dict(n=n, w=1080, h=1920, przezroczyste=(styl != 'koniec')))

with open(os.path.join(OUT, 'lista.json'), 'w') as f:
    json.dump(dict(pliki=lista, rolki={r: [s[0] for s in v] for r, v in ROLKI.items()}), f, ensure_ascii=False, indent=1)
print(len(lista), 'plików HTML w', OUT)
