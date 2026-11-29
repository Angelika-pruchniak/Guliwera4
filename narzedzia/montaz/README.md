# Montaż „Pogaduch na Guliwera 4”

Automat z surowego nagrania robi wersję na YouTube (bez pauz i „yyy”, z lekkimi zbliżeniami), napisy SRT,
transkrypcję z czasami i rolki/Shorty 9:16 z napisami słowo po słowie (kolor koralowy marki, font DM Sans) i tytułem na 2,5 s.

```bash
pip install faster-whisper
python3 narzedzia/montaz/montaz.py nagranie.mov --out wynik
python3 narzedzia/montaz/montaz.py nagranie.mov --out wynik --klipy "01:10-01:52|Korpo kontra własna firma;05:03-05:40|Ile kosztuje mnie firma"
python3 narzedzia/montaz/montaz.py rolka.mp4 --out wynik --tylko-rolka --tytul "Dzień z mojego życia"
```

Czasy w `--klipy` bierzemy z pliku `_transkrypcja.txt` (oś po wycięciu pauz). `--model medium` = dokładniejsze napisy, wolniej.
Model mowy pobiera się z huggingface.co (w środowisku Guliwera4 hosty są dopuszczone; ustaw `HF_HUB_DISABLE_XET=1`).
Font: DM Sans (SIL OFL 1.1), w `fonty/`.

Nowości (29.11): rolki zaczynają się i kończą na granicy zdania (`--dokladnie` = czasy podane ręcznie, bez przesuwania),
na końcu każdej rolki stała plansza „Więcej pogaduch na Guliwera 4” (2,8 s; `--bez-planszy` wyłącza),
pionowe nagranie na YouTube ma rozmyte tło po bokach, `--tylko-klipy` używa zapisanej transkrypcji.
Wskazówka: najlepiej wyznaczać klipy po frazach z transkrypcji (pierwsze i ostatnie słowa), a cięcie robić w połowie pauzy między słowami.
