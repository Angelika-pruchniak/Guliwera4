#!/usr/bin/env python3
"""Filtr „G4 jasny” (marketing/STANDARD-WIZUALNY-SOCIAL.md, main) dla zdjęć i filmów.
Tylko światło i kolor, bez retuszu twarzy. Po filtrze sprawdza średnią jasność (cel 175–195 na skali 0–255).
Użycie:
  python3 social/narzedzia/g4_jasny.py wejscie.jpg wyjscie.jpg      # zdjęcie (dobiera jasność do celu)
  python3 social/narzedzia/g4_jasny.py wejscie.mp4 wyjscie.mp4      # film (stały filtr ze standardu)
  python3 social/narzedzia/g4_jasny.py --sprawdz plik.jpg [...]     # tylko pomiar
"""
import subprocess, sys
from PIL import Image, ImageStat

FILTR = ("eq=brightness=0.06:contrast=1.06:saturation=1.18:gamma=1.22,"
         "colorbalance=rs=0.02:bs=-0.03:rh=0.03:bh=-0.02,"
         "curves=all='0/0.04 0.5/0.6 1/1',unsharp=5:5:0.6")
CEL_MIN, CEL_MAX = 175, 195


def jasnosc(plik):
    return ImageStat.Stat(Image.open(plik).convert('L')).mean[0]


def ffmpeg(wej, wyj, filtr):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wej, '-vf', filtr, '-q:v', '2', wyj], check=True)


if sys.argv[1] == '--sprawdz':
    for f in sys.argv[2:]:
        j = jasnosc(f)
        print(f'{j:5.0f}  {"OK" if j >= 160 else "ZA CIEMNO"}  {f}')
    sys.exit()

wej, wyj = sys.argv[1], sys.argv[2]
if wej.lower().endswith(('.mp4', '.mov', '.m4v')):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wej, '-vf', FILTR, '-c:v', 'libx264', '-crf', '18',
                    '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', wyj], check=True)
    print('film:', wyj)
    sys.exit()

ffmpeg(wej, wyj, FILTR)
j = jasnosc(wyj)
# Dobranie jasności do celu dodatkową gammą (tylko światło, bez zmian kształtów)
gamma = 1.0
for _ in range(8):
    if CEL_MIN <= j <= CEL_MAX:
        break
    gamma *= 1.12 if j < CEL_MIN else 0.92
    ffmpeg(wej, wyj, FILTR + f',eq=gamma={gamma:.3f}')
    j = jasnosc(wyj)
stan = 'OK' if CEL_MIN - 15 <= j <= CEL_MAX + 5 else 'SPRAWDŹ (kadr bardzo ciemny lub bardzo jasny)'
print(f'{wyj}: jasność {j:.0f} ({stan}), dodatkowa gamma {gamma:.2f}')
