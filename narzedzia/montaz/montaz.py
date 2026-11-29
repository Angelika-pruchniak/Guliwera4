#!/usr/bin/env python3
"""Automatyczny montaż „Pogaduch na Guliwera 4”.

Z surowego nagrania (telefon, poziom albo pion) robi:
  1. <nazwa>_dlugi.mp4      – wersja na YouTube 16:9: bez pauz i „yyy”, z delikatnymi zbliżeniami (jump cut + zoom)
  2. <nazwa>.srt             – napisy do wgrania na YouTube
  3. <nazwa>_transkrypcja.txt – tekst z czasami (po cięciu) – z niego wybieramy momenty na rolki
  4. <nazwa>_rolka_NN.mp4    – rolki/Shorty 9:16 z napisami słowo po słowie i tytułem na 2,5 s (gdy podano --klipy)

Przykłady:
  python3 montaz.py nagranie.mov --out wynik
  python3 montaz.py nagranie.mov --out wynik --klipy "01:10-01:52|Korpo kontra własna firma;05:03-05:40|Ile kosztuje mnie firma"
  python3 montaz.py rolka.mp4 --out wynik --tylko-rolka --tytul "Dzień z mojego życia"

Wymaga: ffmpeg, pip install faster-whisper (model pobiera się z huggingface.co przy pierwszym uruchomieniu).
"""
import argparse, json, os, re, subprocess, sys, tempfile

TU = os.path.dirname(os.path.abspath(__file__))
FONTY = os.path.join(TU, 'fonty')
KORAL = '&H003D6BFF'      # #FF6B3D w zapisie ASS (BGR)
ATRAMENT = '&H0040233A'   # #3A2340
BIALY = '&H00FFFFFF'
KREM = '&H00EEF6FF'       # #FFF6EE
WYPELNIACZE = {'yyy', 'yy', 'eee', 'ee', 'eem', 'mmm', 'hmm', 'yyyy', 'eeee', 'em', 'ym', 'yhm'}


def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr[-3000:])
        raise SystemExit('Błąd ffmpeg: ' + ' '.join(cmd[:6]))
    return r.stdout


def info(plik):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:stream_tags=rotate:stream_side_data=rotation',
                       '-show_entries', 'format=duration', '-of', 'json', plik]))
    v = next(s for s in j['streams'] if s['codec_type'] == 'video')
    w, h = int(v['width']), int(v['height'])
    rot = 0
    for sd in v.get('side_data_list', []) or []:
        if 'rotation' in sd: rot = abs(int(sd['rotation']))
    if str(v.get('tags', {}).get('rotate', '0')) in ('90', '270') or rot in (90, 270):
        w, h = h, w
    return w, h, float(j['format']['duration'])


def transkrybuj(plik, model_nazwa):
    os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
    from faster_whisper import WhisperModel
    import numpy as np
    m = WhisperModel(model_nazwa, device='cpu', compute_type='int8')
    # dźwięk dekodujemy ffmpegiem (niezależnie od wersji biblioteki av): 16 kHz, mono, float32
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', plik, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32)
    slownik = 'Angelika Pruchniak-Gąszczyk, Guliwera 4, Pogaduchy na Guliwera 4, Lublin, Warszawa, Akademia Guliwera, Wafel, marża, narzut, EBITDA, strategia na 1 stronie, plan na 2027, korporacja, klienci.'
    seg, _ = m.transcribe(audio, language='pl', word_timestamps=True, vad_filter=True, beam_size=5, initial_prompt=slownik)
    slowa = []
    for s in seg:
        for w in s.words or []:
            t = w.word.strip()
            if not t: continue
            if re.sub(r'[^\wąćęłńóśźż]', '', t.lower()) in WYPELNIACZE: continue
            slowa.append({'t': t, 's': float(w.start), 'k': float(w.end)})
    return slowa


def odcinki(slowa, dlugosc, pauza=0.55, zapas=0.12):
    """Fragmenty do zostawienia: mowa bez pauz dłuższych niż `pauza`."""
    if not slowa: return [(0.0, dlugosc)]
    od = []
    a, b = max(0.0, slowa[0]['s'] - zapas), slowa[0]['k'] + zapas
    for w in slowa[1:]:
        if w['s'] - b > pauza:
            od.append((a, min(b, dlugosc)))
            a = max(0.0, w['s'] - zapas)
        b = w['k'] + zapas
    od.append((a, min(b, dlugosc)))
    return [(x, y) for x, y in od if y - x > 0.25]


def przemapuj(slowa, od):
    """Czasy słów po wycięciu pauz."""
    wynik, przes = [], 0.0
    i = 0
    for a, b in od:
        while i < len(slowa) and slowa[i]['s'] < b:
            w = slowa[i]
            if min(w['k'], b) - max(w['s'], a) > 0.6 * max(w['k'] - w['s'], 0.01):  # słowo w większości w odcinku
                wynik.append({'t': w['t'], 's': max(w['s'], a) - a + przes, 'k': min(w['k'], b) - a + przes})
            i += 1
        przes += b - a
    return wynik


def ts(x, srt=False):
    h, r = divmod(max(x, 0), 3600); m, s = divmod(r, 60)
    if srt: return '%02d:%02d:%02d,%03d' % (h, m, int(s), int(round((s - int(s)) * 1000)) % 1000)
    return '%d:%02d:%05.2f' % (h, m, s)


def grupy(slowa, n=3, max_zn=22):
    g, cur = [], []
    for w in slowa:
        if cur and (len(cur) >= n or len(' '.join(x['t'] for x in cur + [w])) > max_zn or w['s'] - cur[-1]['k'] > 0.6 or cur[-1]['t'][-1:] in '.?!'):
            g.append(cur); cur = []
        cur.append(w)
    if cur: g.append(cur)
    return g


def zapisz_srt(slowa, plik):
    lin = []
    for i, g in enumerate(grupy(slowa, n=8, max_zn=60), 1):
        lin += [str(i), ts(g[0]['s'], True) + ' --> ' + ts(g[-1]['k'], True), ' '.join(w['t'] for w in g), '']
    open(plik, 'w', encoding='utf-8').write('\n'.join(lin))


def zapisz_ass(slowa, plik, W, H, pion, tytul=None, tytul_do=2.6):
    rozm = int(H * (0.05 if pion else 0.06))
    margines = int(H * (0.22 if pion else 0.08))
    nag = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Napis,DM Sans 9pt ExtraBold,{rozm},{BIALY},{BIALY},{ATRAMENT},&H64000000,0,0,0,0,100,100,0,0,1,{max(3, rozm // 12)},{max(2, rozm // 22)},2,60,60,{margines},238
Style: Tytul,DM Sans 9pt ExtraBold,{int(rozm * 0.9)},{ATRAMENT},{ATRAMENT},{KREM},&H00000000,0,0,0,0,100,100,0,0,3,{int(rozm * 0.35)},0,8,80,80,{int(H * 0.12)},238

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    if tytul:
        ev.append(f"Dialogue: 1,{ts(0)},{ts(tytul_do)},Tytul,,0,0,0,,{{\\q0\\fad(150,250)}}{tytul.upper()}")
    for g in grupy(slowa):
        for j, w in enumerate(g):
            k = g[j + 1]['s'] if j + 1 < len(g) else w['k'] + 0.15
            tekst = ' '.join(('{\\c' + KORAL + '&}' + x['t'].upper() + '{\\c' + BIALY + '&}') if x is w else x['t'].upper() for x in g)
            ev.append(f"Dialogue: 0,{ts(w['s'])},{ts(k)},Napis,,0,0,0,,{tekst}")
    open(plik, 'w', encoding='utf-8').write(nag + '\n'.join(ev) + '\n')


def montuj(wej, od, wyj, W0, H0, pion_wyj, zoom=True, ass=None, rozdz=None):
    """Tnie odcinki, co drugi z lekkim zbliżeniem (jump cut), skleja, opcjonalnie wypala napisy."""
    tmp = tempfile.mkdtemp(prefix='montaz_')
    if pion_wyj:
        W, H = rozdz or (1080, 1920)
        if W0 / H0 > 9 / 16:  # poziome nagranie -> kadr ze środka
            baza = f"crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale={W}:{H}"
        else:
            baza = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
    else:
        W, H = rozdz or (1920, 1080)
        if W0 / H0 < 1:  # pionowe nagranie na YouTube 16:9: obraz na środku, rozmyte tło po bokach
            baza = (f"split=2[t][p];[t]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30:3,eq=brightness=-0.05[tl];"
                    f"[p]scale=-2:{H}[pp];[tl][pp]overlay=(W-w)/2:0")
        else:
            baza = f"scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0xFFF6EE"
    lista = []
    for i, (a, b) in enumerate(od):
        f = baza + (f",scale=iw*1.08:ih*1.08,crop={W}:{H}" if zoom and i % 2 == 1 else '') + ',fps=30,format=yuv420p'
        p = os.path.join(tmp, f'{i:04d}.mp4')
        sh(['ffmpeg', '-y', '-v', 'error', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', wej, '-vf', f,
            '-af', 'aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
            '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', p])
        lista.append(p)
    spis = os.path.join(tmp, 'lista.txt')
    open(spis, 'w').write(''.join(f"file '{p}'\n" for p in lista))
    sklejone = os.path.join(tmp, 'sklejone.mp4')
    sh(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', spis, '-c', 'copy', sklejone])
    if ass:
        sh(['ffmpeg', '-y', '-v', 'error', '-i', sklejone, '-vf', f"ass={ass}:fontsdir={FONTY}", '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
            '-c:a', 'copy', '-movflags', '+faststart', wyj])
    else:
        sh(['ffmpeg', '-y', '-v', 'error', '-i', sklejone, '-c', 'copy', '-movflags', '+faststart', wyj])


KONIEC_ZD = ('.', '?', '!', '…')


def do_zdan(nowe, p, q, zapas_konca=8.0, max_cofka=6.0):
    """Przesuwa klip tak, żeby zaczynał się na początku zdania i kończył na końcu zdania (oś po cięciu)."""
    if not nowe: return p, q
    # start: pierwsze słowo >= p, którego poprzednik kończy zdanie; jeśli nie ma blisko, cofamy się do początku zdania
    idx = next((i for i, w in enumerate(nowe) if w['s'] >= p - 0.05), None)
    if idx is None: return p, q
    i = idx
    while i > 0 and not nowe[i - 1]['t'].endswith(KONIEC_ZD) and p - nowe[i - 1]['s'] <= max_cofka:
        i -= 1
    if i > 0 and not nowe[i - 1]['t'].endswith(KONIEC_ZD):
        i = idx
        while i < len(nowe) - 1 and not nowe[i - 1]['t'].endswith(KONIEC_ZD) and nowe[i]['s'] - p < 4: i += 1
    start = max(0.0, nowe[i]['s'] - 0.08)
    # koniec: ostatnie słowo kończące zdanie w zakresie [q-6, q+zapas]
    kand = [w for w in nowe if w['k'] > start + 5 and w['t'].endswith(KONIEC_ZD) and q - 6 <= w['k'] <= q + zapas_konca]
    if kand:
        lepsze = [w for w in kand if w['k'] >= q - 0.5]
        w = lepsze[0] if lepsze else kand[-1]
        koniec = w['k'] + 0.25
    else:
        # brak kropki w pobliżu (długie zdanie): kończymy na ostatnim przecinku przed q, nigdy na spójniku
        przec = [w for w in nowe if w['k'] > start + 5 and w['t'].endswith((',', ';', ':')) and q - 6 <= w['k'] <= q + 0.3]
        koniec = (przec[-1]['k'] + 0.2) if przec else q
    return start, koniec


def plansza_koncowa(plik, W=1080, H=1920, sek=2.8):
    """Stała plansza na koniec rolki: ikona G4, „Więcej pogaduch na Guliwera 4”, @angelika.pgaszczyk, CTA."""
    if os.path.exists(plik): return plik
    ikona = os.path.join(TU, '..', '..', 'logo', 'ikona-512.png')
    f8 = os.path.join(FONTY, 'DMSans-800.ttf'); f7 = os.path.join(FONTY, 'DMSans-700.ttf')
    def txt(t, font, size, y, kolor):
        t = t.replace(':', '\\:').replace("'", "’")
        return f"drawtext=fontfile={font}:text='{t}':fontsize={size}:fontcolor={kolor}:x=(w-text_w)/2:y={y}:alpha='min(1,t/0.4)'"
    vf = (f"[1:v]scale=360:360[ik];[0:v][ik]overlay=(W-w)/2:560:format=auto,"
          + txt('Więcej pogaduch', f8, 84, 1010, '0x3A2340') + ','
          + txt('na Guliwera 4', f8, 84, 1110, '0xE8512A') + ','
          + txt('@angelika.pgaszczyk  ·  guliwera4.pl', f7, 44, 1260, '0x7A6580') + ','
          + f"drawbox=x=(iw-760)/2:y=1380:w=760:h=110:color=0xFF6B3D@1:t=fill,"
          + txt('Napisz PLAN w wiadomości', f8, 50, 1408, '0x3A2340')
          + f",fade=t=in:st=0:d=0.3,format=yuv420p[v]")
    sh(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', f'color=c=0xFFF6EE:s={W}x{H}:r=30:d={sek}', '-loop', '1', '-t', str(sek), '-i', ikona,
        '-f', 'lavfi', '-t', str(sek), '-i', 'anullsrc=r=48000:cl=stereo',
        '-filter_complex', vf, '-map', '[v]', '-map', '2:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '160k', '-shortest', plik])
    return plik


def dolacz_plansze(rolka, plansza):
    tmp = rolka + '.tmp.mp4'
    sh(['ffmpeg', '-y', '-v', 'error', '-i', rolka, '-i', plansza, '-filter_complex',
        '[0:v]fps=30,format=yuv420p,setsar=1[a];[1:v]fps=30,format=yuv420p,setsar=1[b];[0:a]aresample=48000[x];[1:a]aresample=48000[y];[a][x][b][y]concat=n=2:v=1:a=1[v][au]',
        '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', tmp])
    os.replace(tmp, rolka)


def czas(x):
    x = x.strip()
    if ':' not in x: return float(x)
    p = [float(v) for v in x.split(':')]
    return p[0] * 60 + p[1] if len(p) == 2 else p[0] * 3600 + p[1] * 60 + p[2] if len(p) == 3 else p[0]


def main():
    ap = argparse.ArgumentParser(description='Montaż Pogaduch na Guliwera 4')
    ap.add_argument('wejscie'); ap.add_argument('--out', default='wynik')
    ap.add_argument('--model', default='small', help='small (szybki) albo medium (dokładniejszy)')
    ap.add_argument('--klipy', default='', help='"mm:ss-mm:ss|Tytuł;..." – czasy z pliku transkrypcji (po cięciu)')
    ap.add_argument('--tylko-rolka', action='store_true', help='całe nagranie jako jedna rolka 9:16')
    ap.add_argument('--tytul', default='', help='tytuł na pierwsze 2,5 s rolki')
    ap.add_argument('--pauza', type=float, default=0.55, help='wycinaj pauzy dłuższe niż (s)')
    ap.add_argument('--bez-zoomu', action='store_true')
    ap.add_argument('--dokladnie', action='store_true', help='nie przesuwaj granic klipów do zdań (czasy podane ręcznie)')
    ap.add_argument('--bez-planszy', action='store_true', help='bez planszy końcowej „Więcej pogaduch na Guliwera 4”')
    ap.add_argument('--tylko-klipy', action='store_true', help='użyj zapisanej transkrypcji (_dane.json) i zrób tylko rolki z --klipy')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    nazwa = os.path.splitext(os.path.basename(a.wejscie))[0]
    W0, H0, dl = info(a.wejscie)
    dane = os.path.join(a.out, nazwa + '_dane.json')
    if a.tylko_klipy and os.path.exists(dane):
        j = json.load(open(dane)); slowa = j['slowa']; od = [tuple(x) for x in j['odcinki']]
        print('Używam zapisanej transkrypcji.', flush=True)
    else:
        print(f'Nagranie {W0}x{H0}, {dl:.0f} s. Transkrypcja…', flush=True)
        slowa = transkrybuj(a.wejscie, a.model)
        od = odcinki(slowa, dl, pauza=a.pauza)
    nowe = przemapuj(slowa, od)
    po = sum(b - x for x, b in od)
    print(f'Wycięte pauzy: {dl - po:.0f} s ({(dl - po) / dl * 100:.0f}%). Zostaje {po:.0f} s.', flush=True)
    json.dump({'slowa': slowa, 'odcinki': od}, open(os.path.join(a.out, nazwa + '_dane.json'), 'w'), ensure_ascii=False)
    tr = []
    for g in grupy(nowe, n=14, max_zn=110):
        tr.append(f"[{ts(g[0]['s'])[2:7]}] " + ' '.join(w['t'] for w in g))
    open(os.path.join(a.out, nazwa + '_transkrypcja.txt'), 'w', encoding='utf-8').write('\n'.join(tr) + '\n')
    zapisz_srt(nowe, os.path.join(a.out, nazwa + '.srt'))
    zoom = not a.bez_zoomu
    if a.tylko_rolka:
        ass = os.path.join(a.out, nazwa + '_rolka.ass'); zapisz_ass(nowe, ass, 1080, 1920, True, a.tytul or None)
        montuj(a.wejscie, od, os.path.join(a.out, nazwa + '_rolka.mp4'), W0, H0, True, zoom, ass)
        print('Gotowe:', os.path.join(a.out, nazwa + '_rolka.mp4')); return
    if not a.tylko_klipy:
        montuj(a.wejscie, od, os.path.join(a.out, nazwa + '_dlugi.mp4'), W0, H0, False, zoom)
    print('Gotowe: wersja długa, SRT i transkrypcja.', flush=True)
    for n, k in enumerate([k for k in a.klipy.split(';') if k.strip()], 1):
        zakres, _, tyt = k.partition('|')
        p, q = (czas(x) for x in zakres.split('-'))
        if not a.dokladnie: p, q = do_zdan(nowe, p, q)
        # czasy podane na osi po cięciu -> wybieramy fragmenty oryginału
        od_k, przes = [], 0.0
        for x, y in od:
            d = y - x
            s0, s1 = max(p, przes), min(q, przes + d)
            if s1 > s0: od_k.append((x + s0 - przes, x + s1 - przes))
            przes += d
        sl_k = przemapuj(slowa, od_k)
        ass = os.path.join(a.out, f'{nazwa}_rolka_{n:02d}.ass'); zapisz_ass(sl_k, ass, 1080, 1920, True, tyt.strip() or None)
        wyj = os.path.join(a.out, f'{nazwa}_rolka_{n:02d}.mp4')
        montuj(a.wejscie, od_k, wyj, W0, H0, True, zoom, ass)
        if not a.bez_planszy: dolacz_plansze(wyj, plansza_koncowa(os.path.join(a.out, '_plansza_koncowa.mp4')))
        print(f'Rolka {n} gotowa ({p:.1f}–{q:.1f} s): {tyt.strip()}', flush=True)


if __name__ == '__main__':
    main()
