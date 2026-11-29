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
