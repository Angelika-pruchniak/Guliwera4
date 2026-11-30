#!/usr/bin/env python3
"""Dynamiczne rolki 9:16 z gotowej transkrypcji (wynik montaz.py: <nazwa>_dane.json).

Każda rolka: hak (najmocniejsze zdanie na start, z tytułem) → dźwięk przejścia → historia od zdania do zdania,
cięcia co 0,3 s pauzy, zbliżenia na zmianę (1,0 / 1,12 / 1,22) + powolny najazd, napisy słowo po słowie,
wyskakujące hasła na słowach kluczowych, pasek postępu u góry, plansza końcowa „Więcej pogaduch na Guliwera 4”.

Użycie:
  python3 rolka_pro.py robocza.mp4 wynik/robocza_dane.json rolki.json --out rolki
rolki.json: [{"tytul": "...", "hak": ["pierwsze słowa haka", "ostatnie słowa haka"],
              "od": "pierwsze słowa historii", "do": "ostatnie słowa historii",
              "hasla": {"excelach": "EXCEL?", "gotowy": "GOTOWI?"}}, ...]
"""
import argparse, json, os, re, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import montaz as M

W, H = 1080, 1920
ZOOMY = [1.0, 1.12, 1.0, 1.22]
ZOLTY = '&H004AC8FF'  # #FFC84A


def norm(t): return re.sub(r'[^\wąćęłńóśźż]', '', t.lower())


def znajdz(slowa, fraza, od=0):
    f = [norm(x) for x in fraza.split()]
    Wn = [norm(w['t']) for w in slowa]
    for i in range(od, len(Wn) - len(f) + 1):
        if Wn[i:i + len(f)] == f: return i
    raise SystemExit(f'Nie znalazłem frazy: {fraza!r}')


def odcinki_slow(slowa, i0, i1, pauza=0.3):
    """Odcinki oryginału obejmujące słowa i0..i1, z wyciętymi pauzami > pauza (cięcie w połowie przerwy)."""
    od = []
    a = slowa[i0]['s'] - 0.04
    for i in range(i0, i1):
        przerwa = slowa[i + 1]['s'] - slowa[i]['k']
        if przerwa > pauza:
            od.append((a, slowa[i]['k'] + 0.06))
            a = slowa[i + 1]['s'] - 0.05
    od.append((a, slowa[i1]['k'] + 0.12))
    return [(max(0, x), y) for x, y in od if y - x > 0.15]


def renderuj_odcinki(wej, od, tmp, prefiks, W0, H0, start_zoom=0):
    pliki = []
    for n, (a, b) in enumerate(od):
        z = ZOOMY[(n + start_zoom) % len(ZOOMY)]
        d = b - a
        if W0 / H0 > 9 / 16:
            baza = f"crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale={W}:{H}"
        else:
            baza = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
        # powolny najazd: +4% w ciągu odcinka, na bazie zbliżenia z
        najazd = f"scale=w='{W}*{z}*(1+0.04*t/{max(d,0.5):.3f})':h='{H}*{z}*(1+0.04*t/{max(d,0.5):.3f})':eval=frame,crop={W}:{H}"
        vf = f"{baza},{najazd},fps=30,format=yuv420p,setsar=1"
        p = os.path.join(tmp, f'{prefiks}{n:03d}.mp4')
        M.sh(['ffmpeg', '-y', '-v', 'error', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', wej, '-vf', vf,
              '-af', 'aresample=48000,aformat=channel_layouts=stereo', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19',
              '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', p])
        pliki.append(p)
    return pliki


def whoosh(plik):
    if os.path.exists(plik): return plik
    M.sh(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', 'anoisesrc=d=0.45:c=pink:r=48000:a=0.5',
          '-af', 'highpass=f=900,lowpass=f=7000,afade=t=in:st=0:d=0.18,afade=t=out:st=0.18:d=0.27,volume=0.35,aformat=channel_layouts=stereo',
          '-c:a', 'pcm_s16le', plik])
    return plik


def ass_rolki(slowa_os, hasla, tytul, hak_do, D, plik):
    M.zapisz_ass(slowa_os, plik, W, H, True, tytul, tytul_do=max(1.5, hak_do))
    ev = []
    for w in slowa_os:
        k = norm(w['t'])
        for klucz, etyk in hasla.items():
            if k.startswith(norm(klucz)):
                ev.append(f"Dialogue: 2,{M.ts(w['s'])},{M.ts(min(D, w['s'] + 1.1))},Haslo,,0,0,0,,"
                          f"{{\\fscx40\\fscy40\\t(0,140,\\fscx112\\fscy112)\\t(140,240,\\fscx100\\fscy100)\\fad(60,180)}}{etyk.upper()}")
    s = open(plik, encoding='utf-8').read()
    rozm = int(H * 0.075)
    styl = (f"Style: Haslo,DM Sans 9pt ExtraBold,{rozm},{ZOLTY},{ZOLTY},{M.ATRAMENT},&H00000000,0,0,0,0,100,100,0,-8,1,"
            f"{rozm // 9},0,8,60,60,{int(H * 0.30)},238\n")
    s = s.replace('\n[Events]', styl + '\n[Events]', 1) if 'Style: Haslo' not in s else s
    open(plik, 'w', encoding='utf-8').write(s + '\n'.join(ev) + '\n')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('wejscie'); ap.add_argument('dane'); ap.add_argument('rolki'); ap.add_argument('--out', default='rolki')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    slowa = json.load(open(a.dane))['slowa']
    W0, H0, _ = M.info(a.wejscie)
    plansza = M.plansza_koncowa(os.path.join(a.out, '_plansza_koncowa.mp4'))
    sw = whoosh(os.path.join(a.out, '_whoosh.wav'))
    for n, r in enumerate(json.load(open(a.rolki)), 1):
        tmp = tempfile.mkdtemp(prefix='rolka_')
        m0 = znajdz(slowa, r['od']); m1 = znajdz(slowa, r['do'], m0) + len(r['do'].split()) - 1
        od_hak = []
        if r.get('hak'):
            h0 = znajdz(slowa, r['hak'][0]); h1 = znajdz(slowa, r['hak'][1], h0) + len(r['hak'][1].split()) - 1
            od_hak = odcinki_slow(slowa, h0, h1)
        od_main = odcinki_slow(slowa, m0, m1)
        pliki = renderuj_odcinki(a.wejscie, od_hak, tmp, 'h', W0, H0, 1) + renderuj_odcinki(a.wejscie, od_main, tmp, 'm', W0, H0, 0)
        spis = os.path.join(tmp, 'l.txt'); open(spis, 'w').write(''.join(f"file '{p}'\n" for p in pliki))
        skl = os.path.join(tmp, 's.mp4')
        M.sh(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', spis, '-c', 'copy', skl])
        D = float(M.sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', skl]))
        hak_do = sum(y - x for x, y in od_hak)
        # słowa na osi rolki: hak, potem historia
        os_slowa = M.przemapuj(slowa, od_hak + od_main) if od_hak else M.przemapuj(slowa, od_main)
        ass = os.path.join(tmp, 'r.ass'); ass_rolki(os_slowa, r.get('hasla', {}), r.get('tytul'), hak_do, D, ass)
        wyj = os.path.join(a.out, f"Rolka_{n:02d}_{re.sub(r'[^A-Za-z0-9]+', '-', M_ascii(r.get('tytul', 'rolka'))).strip('-')}.mp4")
        pasek = f"drawbox=x=0:y=0:w='iw*t/{D:.3f}':h=12:color=0xFF6B3D@1:t=fill"
        filtr = (f"[0:v]ass={ass}:fontsdir={M.FONTY},{pasek}[v];"
                 + (f"[2:a]adelay={int(max(0, hak_do - 0.2) * 1000)}|{int(max(0, hak_do - 0.2) * 1000)}[sw];[0:a][sw]amix=inputs=2:normalize=0:duration=first,"
                    if od_hak else "[0:a]")
                 + "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]")
        M.sh(['ffmpeg', '-y', '-v', 'error', '-i', skl, '-i', plansza, '-i', sw, '-filter_complex', filtr, '-map', '[v]', '-map', '[a]',
              '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', wyj + '.tmp.mp4'])
        os.replace(wyj + '.tmp.mp4', wyj)
        M.dolacz_plansze(wyj, plansza)
        print(f'Rolka {n}: {os.path.basename(wyj)} ({D:.1f} s + plansza)', flush=True)


def M_ascii(t):
    tr = str.maketrans('ąćęłńóśźżĄĆĘŁŃÓŚŹŻ', 'acelnoszzACELNOSZZ')
    return t.translate(tr)


if __name__ == '__main__':
    main()
