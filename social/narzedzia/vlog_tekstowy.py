#!/usr/bin/env python3
"""Vlogmas G4: vlog z napisami na ekranie (gdy w danym dniu nie ma nagranej mowy).
Każde ujęcie: fragment klipu + kremowa karta z tekstem. Filtr „G4 jasny”, 1080×1920, 30 kl./s, bez dźwięku (muzykę dodajemy w Instagramie).
Użycie: python3 social/narzedzia/vlog_tekstowy.py <folder_z_klipami> <plan.json> <wyjście.mp4>
plan.json: {"dzien": 1, "tytul": "...", "liczba": "24 dni", "koniec": "PLAN"|"pytanie", "pytanie": "...",
            "ujecia": [{"plik": "IMG_1.MOV", "start": 3.0, "dl": 2.5, "tekst": "...", "hak": true}, ...]}
"""
import json, os, sys, tempfile, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vlog_montaz import (W, H, FPS, FILTR, KADR, FR, DM, CAV, KREM, ATR, ZOL, KORAL, KORAL_C,
                         pigulka, tekst_blok, nakladka, plansza_koncowa, sh, dlugosc)
from PIL import Image, ImageDraw
import re

folder, plan_plik, wyj = sys.argv[1], sys.argv[2], sys.argv[3]
cfg = json.load(open(plan_plik))
tmp = tempfile.mkdtemp(prefix='vlogt_')
czesci = []
for i, u in enumerate(cfg['ujecia']):
    src = os.path.join(folder, u['plik'])
    el = []
    if u.get('hak'):
        el.append((pigulka(f"Vlogmas G4 · dzień {cfg['dzien']}/24", DM(36), KORAL + (255,), ATR + (255,)), (90, 1040)))
        el.append((tekst_blok(u['tekst'], FR(88)), (90, 1130)))
    else:
        el.append((tekst_blok(u['tekst'], DM(66)), (90, 1220)))
    if u.get('liczba'):
        el.append((pigulka(f"liczba dnia: {cfg['liczba']}", DM(48), ZOL + (255,), ATR + (255,)), (90, 1100)))
    el.append((pigulka(f"dzień {cfg['dzien']}/24", DM(30, 'Bold'), KREM + (235,), ATR + (255,)), (90, 260)))
    png = os.path.join(tmp, f'n{i}.png'); nakladka(png, el)
    out = os.path.join(tmp, f'u{i}.mp4')
    sh('ffmpeg', '-y', '-loglevel', 'error', '-ss', str(u['start']), '-t', str(u['dl']), '-i', src, '-loop', '1', '-i', png,
       '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000',
       '-filter_complex', f"[0:v]{KADR},{FILTR},setpts=PTS-STARTPTS[v];[v][1:v]overlay=0:0:shortest=1[o]",
       '-map', '[o]', '-map', '2:a', '-t', str(u['dl']), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-ac', '2', out)
    czesci.append(out)
kon = os.path.join(tmp, 'koniec.png'); plansza_koncowa(kon, cfg)
sh('ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', kon, '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000',
   '-t', '2.2', '-vf', f'fps={FPS},format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-c:a', 'aac', '-ar', '48000', '-ac', '2',
   os.path.join(tmp, 'koniec.mp4'))
czesci.append(os.path.join(tmp, 'koniec.mp4'))
lista = os.path.join(tmp, 'l.txt'); open(lista, 'w').write(''.join(f"file '{c}'\n" for c in czesci))
sh('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
   '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', wyj)
# okładka: kadr z ujęcia z twarzą (pierwsze ujęcie z "okladka": true) + szablon
u = next((x for x in cfg['ujecia'] if x.get('okladka')), cfg['ujecia'][0])
kadr = os.path.join(tmp, 'kadr.png')
sh('ffmpeg', '-y', '-loglevel', 'error', '-ss', str(u['start'] + u['dl'] / 2), '-i', os.path.join(folder, u['plik']), '-frames:v', '1',
   '-vf', f'{KADR},{FILTR}', kadr)
okl = Image.open(kadr).convert('RGBA')
gr = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dg = ImageDraw.Draw(gr)
for y in range(900, H):
    dg.line((0, y, W, y), fill=KREM + (min(235, int((y - 900) / 500 * 235)),))
okl.alpha_composite(gr)
okl.alpha_composite(pigulka(f"Vlogmas G4 · dzień {cfg['dzien']}/24", DM(34), KORAL + (255,), ATR + (255,)), (80, 1080))
d = ImageDraw.Draw(okl); f = FR(108); y = 1170
for linia in re.findall(r'.{1,18}(?:\s|$)', cfg['tytul'] + ' '):
    d.text((80, y), linia.strip(), font=f, fill=ATR); y += 120
d.text((80, y + 10), f"liczba dnia: {cfg['liczba']}", font=CAV(60), fill=KORAL_C)
okl.convert('RGB').save(wyj.replace('.mp4', '-okladka.jpg'), quality=92)
print(wyj, f'{dlugosc(wyj):.1f} s')
