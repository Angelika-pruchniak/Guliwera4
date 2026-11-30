#!/usr/bin/env python3
"""Vlogmas G4: automatyczny montaż jednego dnia z surowych klipów Angeliki.

Wejście: folder z klipami z telefonu (pion) + plik dzien.json:
{
  "dzien": 1, "tytul": "Grudzień na jednej kartce", "hak": "Mój grudzień na 1 kartce",
  "liczba": "24 dni", "koniec": "PLAN" | "pytanie", "pytanie": "Jaki jest Twój cel na grudzień?",
  "mowa": ["mowa1.mp4"],            # klipy, w których mówisz do kamery (dźwięk = główna ścieżka)
  "przebitki": ["kawa.mp4", "okno.mp4", "ozdoby.mp4"],   # krótkie ujęcia z dnia (bez mówienia)
  "napisy": "napisy.srt"            # opcjonalnie: napisy (z Opus Clip / Edits); bez nich film jest bez napisów mowy
}
Montaż:
  1) filtr „G4 jasny” (marketing/STANDARD-WIZUALNY-SOCIAL.md), kadr 1080×1920, 30 kl./s;
  2) z mowy wycinane są pauzy (cisza > 0,45 s), zostaje rytm „jump cut”;
  3) start: hak na przebitce (2 s), potem mowa; co ok. 4 s mowy obraz przechodzi na 1,8 s przebitki,
     a głos leci dalej (tak wygląda vlog, a nie „gadająca głowa”);
  4) liczba dnia w żółtej pigułce od 2. sekundy mowy, pasek „Vlogmas G4 · dzień X/24”, plansza końcowa 2 s;
  5) eksport MP4 H.264 + okładka JPG (kadr z mowy + szablon).
Użycie: python3 social/narzedzia/vlog_montaz.py <folder_dnia> [wyjście.mp4]
Bez retuszu twarzy, bez zmiany rysów. Dzieci nie pokazujemy (pilnuje Angelika przy nagrywaniu, ja przy montażu).
"""
import json, os, re, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
FILTR = ("eq=brightness=0.06:contrast=1.06:saturation=1.18:gamma=1.22,"
         "colorbalance=rs=0.02:bs=-0.03:rh=0.03:bh=-0.02,curves=all='0/0.04 0.5/0.6 1/1',unsharp=5:5:0.6")
KADR = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS}"
FONTY = os.path.expanduser('~/.fonts')
KREM, ATR, ZOL, KORAL, KORAL_C = (255, 246, 238), (58, 35, 64), (255, 200, 74), (255, 107, 61), (232, 81, 42)


def font(plik, wariant, r):
    f = ImageFont.truetype(os.path.join(FONTY, plik), r)
    try:
        f.set_variation_by_name(wariant)
    except Exception:
        pass
    return f


FR = lambda r: font('Fraunces%5BSOFT,WONK,opsz,wght%5D.ttf', 'SemiBold', r)
DM = lambda r, w='ExtraBold': font('DMSans%5Bopsz,wght%5D.ttf', w, r)
CAV = lambda r: font('Caveat%5Bwght%5D.ttf', 'Bold', r)


def sh(*a):
    subprocess.run(a, check=True)


def dlugosc(plik):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', plik],
                         capture_output=True, text=True).stdout.strip()
    return float(out or 0)


def ma_audio(plik):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index',
                          '-of', 'csv=p=0', plik], capture_output=True, text=True).stdout.strip()
    return bool(out)


def normalizuj(wej, wyj, z_dzwiekiem=True, start=None, koniec=None):
    cmd = ['ffmpeg', '-y', '-loglevel', 'error']
    if start is not None:
        cmd += ['-ss', f'{start:.3f}']
    if koniec is not None:
        cmd += ['-to', f'{koniec:.3f}']
    cmd += ['-i', wej]
    if not (z_dzwiekiem and ma_audio(wej)):
        cmd += ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000', '-shortest']
        mapa = ['-map', '0:v:0', '-map', '1:a:0']
    else:
        mapa = ['-map', '0:v:0', '-map', '0:a:0']
    cmd += mapa + ['-vf', f'{KADR},{FILTR}', '-af', 'aresample=48000,highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11',
                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p',
                   '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', wyj]
    sh(*cmd)


def fragmenty_mowy(plik, prog_db=-35, min_cisza=0.45, zapas=0.12):
    """Zwraca listę (start, koniec) fragmentów z mową – wycina pauzy."""
    err = subprocess.run(['ffmpeg', '-i', plik, '-af', f'silencedetect=noise={prog_db}dB:d={min_cisza}', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    cisze, s = [], None
    for linia in err.splitlines():
        m = re.search(r'silence_start: ([\d.]+)', linia)
        if m:
            s = float(m.group(1))
        m = re.search(r'silence_end: ([\d.]+)', linia)
        if m and s is not None:
            cisze.append((s, float(m.group(1)))); s = None
    calosc = dlugosc(plik)
    if s is not None:
        cisze.append((s, calosc))
    frag, t = [], 0.0
    for a, b in cisze:
        if a - t > 0.25:
            frag.append((max(0, t - zapas), min(calosc, a + zapas)))
        t = b
    if calosc - t > 0.25:
        frag.append((max(0, t - zapas), calosc))
    return frag or [(0, calosc)]


def pigulka(tekst, f, tlo, kolor, pad=(30, 16)):
    w = int(f.getlength(tekst)) + 2 * pad[0]; h = f.size + 2 * pad[1]
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), h // 2, fill=tlo)
    d.text((pad[0], pad[1] - f.size * 0.08), tekst, font=f, fill=kolor)
    return im


def nakladka(plik, elementy):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for el, xy in elementy:
        im.alpha_composite(el, xy)
    im.save(plik)


def tekst_blok(tekst, f, max_w=900):
    slowa, linie, akt = tekst.split(), [], ''
    for s in slowa:
        t = (akt + ' ' + s).strip()
        if f.getlength(t) > max_w and akt:
            linie.append(akt); akt = s
        else:
            akt = t
    linie.append(akt)
    lh = int(f.size * 1.18)
    w = int(max(f.getlength(l) for l in linie)) + 80; h = lh * len(linie) + 50
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), 32, fill=KREM + (245,))
    for i, l in enumerate(linie):
        d.text((40, 22 + i * lh), l, font=f, fill=ATR)
    return im


def plansza_koncowa(plik, cfg):
    im = Image.new('RGB', (W, H), KREM)
    d = ImageDraw.Draw(im)
    d.ellipse((560, -380, 1460, 520), fill=(255, 217, 228))
    d.ellipse((-320, 1420, 420, 2160), fill=(255, 239, 199))
    if cfg.get('koniec') == 'PLAN':
        tyt, pod = 'Napisz PLAN', 'wyślę Ci darmowy plan na 2027'
    else:
        tyt, pod = cfg.get('pytanie', 'A jak to wygląda u Ciebie?'), 'napisz w komentarzu'
    f = FR(110)
    while f.getlength(tyt) > 920:
        f = FR(f.size - 6)
    d.text((W / 2, 820), tyt, font=f, fill=ATR, anchor='mm')
    d.text((W / 2, 960), pod, font=CAV(64), fill=KORAL_C, anchor='mm')
    d.text((W / 2, 1120), 'Vlogmas G4 · @angelika.pgaszczyk', font=DM(40, 'Medium'), fill=(122, 101, 128), anchor='mm')
    im.save(plik)


def main(folder, wyj=None):
    cfg = json.load(open(os.path.join(folder, 'dzien.json')))
    wyj = wyj or os.path.join(folder, f"vlogmas-dzien-{cfg['dzien']:02d}.mp4")
    tmp = tempfile.mkdtemp(prefix='vlog_')
    p = lambda n: os.path.join(tmp, n)

    # 1) mowa bez pauz
    mowa_czesci = []
    for i, m in enumerate(cfg['mowa']):
        src = os.path.join(folder, m)
        for j, (a, b) in enumerate(fragmenty_mowy(src)):
            out = p(f'm{i}_{j}.mp4'); normalizuj(src, out, True, a, b); mowa_czesci.append(out)
    lista = p('mowa.txt')
    open(lista, 'w').write(''.join(f"file '{x}'\n" for x in mowa_czesci))
    mowa = p('mowa.mp4')
    sh('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', mowa)
    D = dlugosc(mowa)

    # 2) przebitki (bez dźwięku), po 2,5 s ze środka klipu
    prz = []
    for i, b in enumerate(cfg.get('przebitki', [])):
        src = os.path.join(folder, b); d = dlugosc(src); s = max(0, d / 2 - 1.25)
        out = p(f'b{i}.mp4'); normalizuj(src, out, False, s, s + min(2.5, d)); prz.append(out)

    # 3) hak: pierwsza przebitka (2 s) z napisem; potem mowa z wstawkami przebitek co ~4 s (głos ciągle leci)
    hak_klip = prz.pop(0) if prz else None
    nakladka(p('hak.png'), [(tekst_blok(cfg['hak'], FR(84)), (90, 1180)),
                             (pigulka(f"Vlogmas G4 · dzień {cfg['dzien']}/24", DM(34), KORAL + (255,), ATR + (255,)), (90, 1080))])
    nakladka(p('liczba.png'), [(pigulka(f"liczba dnia: {cfg['liczba']}", DM(46), ZOL + (255,), ATR + (255,)), (90, 1500)),
                               (pigulka(f"dzień {cfg['dzien']}/24", DM(30, 'Bold'), KREM + (235,), ATR + (255,)), (90, 260))])
    plansza_koncowa(p('koniec.png'), cfg)

    wst = []  # (czas_start_w_mowie, klip_przebitki)
    t = 4.0
    for k in prz:
        if t + 1.8 > D - 1.5:
            break
        wst.append((t, k)); t += 5.5

    wejscia = ['-i', mowa]
    for _, k in wst:
        wejscia += ['-i', k]
    fc, ostatni = [], '[0:v]'
    for n, (ts, _) in enumerate(wst, start=1):
        fc.append(f"[{n}:v]setpts=PTS-STARTPTS+{ts}/TB[pb{n}]")
        fc.append(f"{ostatni}[pb{n}]overlay=enable='between(t,{ts},{ts + 1.8})':eof_action=pass[v{n}]")
        ostatni = f'[v{n}]'
    n_l = len(wst) + 1
    wejscia += ['-loop', '1', '-i', p('liczba.png')]
    fc.append(f"{ostatni}[{n_l}:v]overlay=0:0:enable='gte(t,1.5)'[vl]")
    srt = cfg.get('napisy')
    if srt and os.path.exists(os.path.join(folder, srt)):
        styl = "FontName=DM Sans,FontSize=13,Bold=1,PrimaryColour=&H00402333,BackColour=&H10EEF6FF,BorderStyle=3,Outline=6,Shadow=0,MarginV=230,Alignment=2"
        fc.append(f"[vl]subtitles='{os.path.join(folder, srt)}':force_style='{styl}'[vs]"); ostatni = '[vs]'
    else:
        ostatni = '[vl]'
    sh('ffmpeg', '-y', '-loglevel', 'error', *wejscia, '-filter_complex', ';'.join(fc), '-map', ostatni, '-map', '0:a',
       '-t', f'{D:.3f}', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k',
       p('srodek.mp4'))

    # hak (2 s) i plansza końcowa (2 s)
    if hak_klip:
        sh('ffmpeg', '-y', '-loglevel', 'error', '-i', hak_klip, '-loop', '1', '-i', p('hak.png'), '-filter_complex',
           '[0:v][1:v]overlay=0:0[v]', '-map', '[v]', '-map', '0:a', '-t', '2', '-c:v', 'libx264', '-preset', 'veryfast',
           '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-ac', '2', p('hak.mp4'))
    sh('ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', p('koniec.png'), '-f', 'lavfi', '-i',
       'anullsrc=channel_layout=stereo:sample_rate=48000', '-t', '2', '-vf', f'fps={FPS},format=yuv420p', '-c:v', 'libx264',
       '-preset', 'veryfast', '-crf', '18', '-c:a', 'aac', '-ar', '48000', '-ac', '2', p('koniec.mp4'))
    czesci = ([p('hak.mp4')] if hak_klip else []) + [p('srodek.mp4'), p('koniec.mp4')]
    open(p('all.txt'), 'w').write(''.join(f"file '{x}'\n" for x in czesci))
    sh('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', p('all.txt'), '-c:v', 'libx264', '-preset', 'slow',
       '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', wyj)

    # okładka: kadr z mowy + szablon Vlogmas
    sh('ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{min(1.0, D / 3):.2f}', '-i', mowa, '-frames:v', '1', p('kadr.png'))
    okl = Image.open(p('kadr.png')).convert('RGBA')
    gr = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dg = ImageDraw.Draw(gr)
    for y in range(900, H):
        a = min(235, int((y - 900) / 500 * 235)); dg.line((0, y, W, y), fill=KREM + (a,))
    okl.alpha_composite(gr)
    okl.alpha_composite(pigulka(f"Vlogmas G4 · dzień {cfg['dzien']}/24", DM(34), KORAL + (255,), ATR + (255,)), (80, 1080))
    d = ImageDraw.Draw(okl); f = FR(108); y = 1170
    for linia in re.findall(r'.{1,18}(?:\s|$)', cfg['tytul'] + ' '):
        d.text((80, y), linia.strip(), font=f, fill=ATR); y += 120
    d.text((80, y + 10), f"liczba dnia: {cfg['liczba']}", font=CAV(60), fill=KORAL_C)
    okl.convert('RGB').save(wyj.replace('.mp4', '-okladka.jpg'), quality=92)
    print(f'{wyj}  ({dlugosc(wyj):.1f} s, mowa po cięciu pauz {D:.1f} s, przebitek w środku: {len(wst)})')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
