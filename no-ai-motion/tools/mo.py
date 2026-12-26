#!/usr/bin/env python3
"""mo.py: everything for one film folder.
  new <film> [--from TEMPLATE]      start a film (empty, or a copy of a built-in template)
  font <film> "Inter:700" ["Playfair Display:500i" ...]   get font files, prints the PostScript names for film.jsx
  check <film>                      run the script in the strict After Effects stand-in + quality rules
  sheet <film> [--n 24] [--t0 a --t1 b] [--out f.png]     look at frames (small range = every frame of a move)
  frame <film> 3.2 [--out f.png]    one large frame
  preview <film> [--k 0.45] [--fps 24]     mp4 with sound
  depth <film> [--n 8] [--t0 a --t1 b]     geometry sheet: layers coloured by distance from the lens + camera audit
  pack <film> [--out x.zip]         check, then ZIP: BUILD.jsx + assets + fonts + preview + README"""
import argparse, json, os, re, shutil, subprocess, sys, wave, zipfile, math
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parent; sys.path.insert(0, str(H))
def need(*mods):
    m = [p for i, p in mods if __import__('importlib').util.find_spec(i) is None]
    if m: subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', *m], check=True)
need(('skia', 'skia-python'), ('uharfbuzz', 'uharfbuzz'), ('fontTools', 'fonttools'), ('numpy', 'numpy'), ('PIL', 'pillow'), ('imageio_ffmpeg', 'imageio-ffmpeg'), ('svgelements', 'svgelements'))
import numpy as np
def node():
    n = shutil.which('node')
    if n: return n
    need(('nodejs_wheel', 'nodejs-wheel-binaries')); import nodejs_wheel; return str(Path(nodejs_wheel.__file__).parent / 'bin' / 'node')
esc = lambda s: re.sub(r'[^\x00-\x7e]', lambda m: ''.join('\\u%04x' % int.from_bytes(m.group().encode('utf-16-be')[i:i + 2], 'big') for i in range(0, len(m.group().encode('utf-16-be')), 2)), s)
J = lambda o: esc(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
def fontfiles(film): return {ps: f for f in sorted((film / 'fonts').glob('*.[to]tf')) for ps in [psname(f)]}
def usedfonts(film): s = (film / 'film.jsx').read_text('utf-8'); return {ps: f for ps, f in fontfiles(film).items() if ps in s}
def psname(f):
    from fontTools.ttLib import TTFont
    t = TTFont(f, lazy=True); return t['name'].getDebugName(6)
def getfont(film, spec):
    import urllib.request, urllib.parse
    d = film / 'fonts'; d.mkdir(exist_ok=True)
    if Path(spec).suffix.lower() in ('.ttf', '.otf'): dst = d / Path(spec).name; shutil.copy(spec, dst); return dst
    fam, _, w = spec.partition(':'); it = w.endswith('i'); w = w.rstrip('i') or '400'; f = d / (re.sub(r'\W+', '-', f"{fam}-{w}{'i' if it else ''}") + '.ttf')
    if f.exists(): return f
    q = fam.replace(' ', '+') + (f':ital,wght@1,{w}' if it else f':wght@{w}'); err = None
    for u in (q, fam.replace(' ', '+') if w == '400' and not it else None):
        if not u: continue
        try:
            css = urllib.request.urlopen('https://fonts.googleapis.com/css2?family=' + urllib.parse.quote(u, safe='+:,@'), timeout=30).read().decode(); f.write_bytes(urllib.request.urlopen(re.search(r'url\((https://[^)]+\.ttf)\)', css).group(1), timeout=60).read()); return f
        except Exception as e: err = e
    sys.exit(f"font '{spec}' not available ({err})")
def metrics(film, text):
    import uharfbuzz as hb; from fontTools.ttLib import TTFont
    ch = sorted(set(text) | set(map(chr, range(32, 127)))); ch = [c for c in ch if c >= ' ']; ar = re.compile('[\u0590-\u08ff\ufb1d-\ufefc]'); out, strs = {}, {}; lines = {l for s in re.findall(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"", text) for x in s if x and ar.search(x) for l in re.split(r'\\n|\n', x)}; lines |= {w for l in lines for w in l.split()}
    for l in list(lines): W = l.split(); lines |= {' '.join(W[i:j]) for i in range(len(W)) for j in range(i + 1, len(W) + 1)}
    for ps, f in fontfiles(film).items():
        face = hb.Face(hb.Blob.from_file_path(str(f))); font = hb.Font(face); t = TTFont(f, lazy=True); cm = t.getBestCmap(); gs = t.getGlyphSet(); adv, box, kern = {}, {}, {}
        def w(s):
            b = hb.Buffer(); b.add_str(s); b.guess_segment_properties(); hb.shape(font, b, {'liga': False}); return sum(p.x_advance for p in b.glyph_positions)
        for c in ch:
            if ord(c) not in cm: continue
            adv[c] = w(c); g = font.get_glyph_extents(font.get_nominal_glyph(ord(c)))
            if g and g.height: box[c] = [g.x_bearing, g.y_bearing + g.height, g.x_bearing + g.width, g.y_bearing]
        L = [c for c in ch if c in adv and c != ' ']
        for a in L:
            for b in L:
                k = w(a + b) - adv[a] - adv[b]
                if k: kern[a + b] = k
        for l in lines: strs[f'{ps}|{l}'] = w(l)
        out[ps] = dict(upm=face.upem, adv=adv, box=box, kern=kern)
    return out, strs
def media(film):
    from PIL import Image; M = {}
    for f in (film / 'assets').rglob('*'):
        e = f.suffix.lower(); k = str(f.resolve())
        if e in ('.png', '.jpg', '.jpeg'):
            with Image.open(f) as im: M[k] = dict(w=im.width, h=im.height)
            m = re.match(r'(.*?)(\d+)(\.\w+)$', f.name)
            if m: S = sorted(x.name for x in f.parent.glob('*' + e) if re.match(re.escape(m[1]) + r'\d+' + re.escape(m[3]) + '$', x.name)); M[k]['seq'] = dict(M[k], w=im.width, h=im.height, files=S, fps=30, dur=len(S) / 30); M[k]['seq'].pop('seq', None)
        elif e == '.wav':
            with wave.open(str(f)) as w: M[k] = dict(dur=w.getnframes() / w.getframerate())
        elif e in ('.mp4', '.mov', '.mp3'):
            from render import ffmpeg
            s = subprocess.run([ffmpeg(), '-i', str(f)], capture_output=True, text=True).stderr; d = re.search(r'Duration: (\d+):(\d+):([\d.]+)', s); z = re.search(r'Video:.*? (\d{2,5})x(\d{2,5})', s); r = re.search(r'([\d.]+) fps', s); M[k] = dict(dur=int(d[1]) * 3600 + int(d[2]) * 60 + float(d[3]), w=int(z[1]) if z else 0, h=int(z[2]) if z else 0, fps=float(r[1]) if r else 30)
    return M
def peaks(film):
    P = {}
    for f in (film / 'assets' / 'sound').glob('*.wav'):
        with wave.open(str(f)) as w:
            if w.getnframes() / w.getframerate() > 4: continue
            x = np.abs(np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float)); x = x.reshape(-1, w.getnchannels()).max(1); n = 480; e = x[:len(x) // n * n].reshape(-1, n).max(1); P[f.name] = round(float(np.argmax(e)) * n / w.getframerate(), 3)
    return P
def build(film, strict=True, widths=None):
    src = (film / 'film.jsx').read_text('utf-8'); art = json.loads((film / 'art.json').read_text()) if (film / 'art.json').exists() else {}; voice = json.loads((film / 'voice.json').read_text()) if (film / 'voice.json').exists() else []
    parts = [(ROOT / 'engine' / 'mg.jsx').read_text(), (ROOT / 'engine' / 'moves.jsx').read_text(), (ROOT / 'engine' / 'stage.jsx').read_text(), (ROOT / 'engine' / 'depth.jsx').read_text(), f'MG.strict = {"true" if strict else "false"};\nMG.ART = {J(art)};\nMG.VOICE = {J(voice)};\nMG.PEAK = {J(peaks(film))};\nMG.FONTFILES = {J([[ps, f.name] for ps, f in usedfonts(film).items()])};\nMG.FONTW = {J(widths or {})};\n', 'function FILM_MAIN() {\n' + src + '\n}\n', (ROOT / 'engine' / 'foot.jsx').read_text()]
    return esc('\n'.join(parts)), src
def sim(film, strict=True):
    film = Path(film); (film / 'assets').mkdir(exist_ok=True); txt, src = build(film, strict); t = film / '.work'; t.mkdir(exist_ok=True); b = film / 'BUILD.jsx'; b.write_text(txt, 'utf-8')
    F, S = metrics(film, src + json.dumps(json.loads((film / 'voice.json').read_text()), ensure_ascii=False) if (film / 'voice.json').exists() else src); (t / 'meta.json').write_text(json.dumps(dict(fonts=F, strings=S, media=media(film)))); r = subprocess.run([node(), '--max-old-space-size=1400', str(H / 'sim.js'), str(b), str(t / 'meta.json'), str(t / 'project.json')], capture_output=True, text=True); b.unlink()
    try: res = json.loads(r.stdout.strip().split('\n')[-1])
    except Exception: res = dict(ok=False, kind='crash', msg=r.stdout[-800:] + r.stderr[-1500:])
    if not res['ok']:
        off = txt[:txt.index('function FILM_MAIN() {')].count('\n') + 1; n = src.count('\n') + 1
        m = re.sub(r'BUILD\.jsx:(\d+)', lambda q: f'film.jsx:{int(q[1]) - off}' if off < int(q[1]) <= off + n else f'engine:{q[1]}', res['msg']); m = re.sub(r'line (\d+):', lambda q: f'film.jsx line {int(q[1]) - off}:' if off < int(q[1]) <= off + n else f'engine line {q[1]}:', m); m = re.sub(r'\((\d+):(\d+)\)', lambda q: f'(film.jsx {int(q[1]) - off}:{q[2]})' if off < int(q[1]) <= off + n else q[0], m); sys.exit(f"SCRIPT ERROR ({res['kind']}): {m[:1500]}")
    return json.loads((t / 'project.json').read_text()), res
def renderer(film, P, k, samples=6):
    from render import Renderer; return Renderer(P, {ps: str(f) for ps, f in fontfiles(Path(film)).items()}, k, samples)
def png(im): import skia; from PIL import Image; return Image.fromarray(im.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB')
def sheet(film, a):
    from PIL import Image, ImageDraw
    P, _ = sim(film); C = P['comps'][str(P['main'])]; t0 = a.t0 or 0; t1 = a.t1 or C['dur'] - .05; n = a.n; tall = C['h'] > C['w']; cw = 190 if tall else 330; R = renderer(film, P, cw / C['w']); cols = min(n, 8 if tall else 5); fr = []
    for i in range(n): t = round((t0 + (t1 - t0) * i / max(1, n - 1)) * C['fps']) / C['fps']; fr.append((t, png(R.frame(t))))
    w, h = fr[0][1].size; S = Image.new('RGB', (cols * (w + 6), -(-n // cols) * (h + 20)), '#3a3a3a'); d = ImageDraw.Draw(S)
    for i, (t, im) in enumerate(fr): x, y = i % cols * (w + 6), i // cols * (h + 20); d.text((x + 3, y + 3), f'{t:.2f}s', fill='#ffe45c'); S.paste(im, (x, y + 16))
    out = a.out or str(Path(film) / 'sheet.png'); S.save(out); print(out, S.size)
def depthsheet(film, a):
    """Geometry audit: the frame with every 3D layer outlined and coloured by its distance from the lens
    (near = red, far = blue), plus the camera's path height and focus at that moment. Judges rooms,
    doorway flights and layer depth without rendering the whole film."""
    import colorsys
    from PIL import Image, ImageDraw
    P, _ = sim(film); film = Path(film)
    C = None
    for c in P['comps'].values():
        if any(L['kind'] == 'camera' for L in c['layers']): C = c; break
    if C is None: sys.exit('no camera in this film: depth sheet is for 3D/stage films (flat films have no depth to audit)')
    R = renderer(film, P, 340 / max(C['w'], C['h'])); fw = R
    camL = next(L for L in C['layers'] if L['kind'] == 'camera')
    t0 = a.t0 or 0; t1 = a.t1 or C['dur'] - .05; n = max(1, a.n)
    tall = C['h'] > C['w']; cols = 2 if tall else 3
    frames = []; audit = []
    for i in range(n):
        t = round((t0 + (t1 - t0) * i / max(1, n - 1)) * C['fps']) / C['fps']
        im = png(R.frame(t, comp=None) if False else _frame_of(R, P, C, t)); W0, H0 = im.size; sx, sy = W0 / C['w'], H0 / C['h']
        d = ImageDraw.Draw(im, 'RGBA')
        cam = fw.cam(C, t); eye = np.linalg.inv(cam[1])[:3, 3] if cam else np.zeros(3)
        co = camL['p']['ADBE Camera Options Group']['kids']
        try: foc = fw.v(co['ADBE Camera Focus Distance'], t)
        except Exception: foc = 0
        items = []
        for L in C['layers']:
            if not L['on'] or not L['three'] or L['kind'] in ('null', 'camera', 'light') or not (L['in'] <= t + 1e-6 < L['out']): continue
            if L['name'].startswith('side '): continue
            M, dep = fw.screen(C, L, t, cam)
            ctr_v = (dep @ np.array([0., 0., 0., 1.])) if dep is not None else np.zeros(4)
            dist = float(np.linalg.norm(ctr_v[:3] - np.zeros(3))) if dep is not None else 0
            cen = M @ np.array([0., 0., 1.]); 
            if abs(cen[2]) < 1e-6: continue
            cx, cy = cen[0] / cen[2] * sx, cen[1] / cen[2] * sy
            b = None
            try: rr = fw.bounds(C, L, t, [(t, cam)], R.k)
            except Exception: rr = None
            if rr: b = (rr.left() * sx, rr.top() * sy, rr.right() * sx, rr.bottom() * sy)
            items.append((dist, L, cx, cy, b))
        if items:
            ds = [x[0] for x in items]; d0, d1 = min(ds), max(ds) or 1
            for dist, L, cx, cy, b in items:
                u = 0 if d1 <= d0 else (dist - d0) / (d1 - d0)
                r, g, bl = [int(v * 255) for v in colorsys.hsv_to_rgb(0.62 - 0.62 * (1 - u), .85, 1)]
                col = (r, g, bl, 220)
                if b and (b[2] - b[0]) > 6 and (b[3] - b[1]) > 6:
                    d.rectangle(b, outline=col, width=2)
                    if (b[2] - b[0]) * (b[3] - b[1]) > 0.012 * W0 * H0 and len(L['name']) < 26: d.text((b[0] + 2, b[1] + 2), L['name'], fill=col)
                else:
                    d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], outline=col, width=2)
            audit.append((t, eye.copy(), float(foc), d0, d1, len(items)))
        d.rectangle([0, 0, W0, 15], fill=(10, 10, 10, 200)); d.text((4, 3), f'{t:.2f}s  cam y={eye[1]:.0f} z={eye[2]:.0f}  focus={foc:.0f}', fill='#ffe45c')
        frames.append(im)
    if not frames: sys.exit('no frames')
    w, h = frames[0].size; S = Image.new('RGB', (cols * (w + 6), -(-len(frames) // cols) * (h + 6)), '#333333')
    for i, im in enumerate(frames): S.paste(im, ((i % cols) * (w + 6), (i // cols) * (h + 6)))
    out = a.out or str(film / 'depth.png'); S.save(out)
    if audit:
        ys = [x[1][1] for x in audit]; zs = [x[1][2] for x in audit]; fs = [x[2] for x in audit if x[2] > 50] or [0]
        print(f'{out}  camera y {min(ys):.0f}..{max(ys):.0f} (floor rule: never above -100), z {min(zs):.0f}..{max(zs):.0f}, focus {min(fs):.0f}..{max(fs):.0f}, up to {max(x[5] for x in audit)} depth layers/frame')
    return out

def measure(film, a):
    """Spacing proof: the exact on-screen boxes the checker measures, printed per sampled moment —
    edges as % of frame, nearest gaps between resting single-line words, margins. `--t0/--t1` picks the
    window, `--n` how many moments. What `check` enforces, `measure` shows."""
    import check as _ck
    P, _ = sim(film); film = Path(film); M = P['comps'][str(P['main'])]; W, H = M['w'], M['h']; short = min(W, H)
    boxes = {}; _ck.run(film, fast=False, collect=boxes)
    ts = sorted(boxes); t0 = a.t0 if a.t0 is not None else (ts[0] if ts else 0); t1 = a.t1 if a.t1 is not None else (ts[-1] if ts else 0)
    cand = [t for t in ts if t0 <= t <= t1]
    n = max(1, a.n); pick = [cand[min(len(cand) - 1, round(i * (len(cand) - 1) / max(1, n - 1)))] for i in range(n)] if len(cand) > 1 else cand
    worst_m = 1.0
    for t in pick:
        vis = []
        for b in boxes[t]:
            if b['o'] < .5: continue
            u = (min(x[0] for x in b['B']), min(x[1] for x in b['B']), max(x[2] for x in b['B']), max(x[3] for x in b['B']))
            inter = u[2] > 0 and u[0] < W and u[3] > 0 and u[1] < H
            inside = u[0] >= 0 and u[2] <= W and u[1] >= 0 and u[3] <= H
            vis.append((b, u, inter, inside))
            if inside: worst_m = min(worst_m, u[0] / W, 1 - u[2] / W)
        print(f"\n=== t={t:.2f}s  frame {W}x{H}  ({len(vis)} texts visible)")
        for b, u, inter, inside in vis:
            mgn = min(u[0], W - u[2]) / W * 100
            tag = '' if inside else ('  [transit: crosses the frame]' if inter else '  [off-frame]')
            print(f"  '{b['text'][:30]:30s}' x {u[0]/W*100:5.1f}-{u[2]/W*100:5.1f}%  y {u[1]/H*100:5.1f}-{u[3]/H*100:5.1f}%  margin {mgn:4.1f}%  size {b['z']/short*100:.1f}%{tag}")
        one = [(b, u) for b, u, inter, inside in vis if inter and b['ls'] == 1 and len(b['text'].split()) <= 6]
        for i, (ba, A) in enumerate(one):
            for bb, B in one[i + 1:]:
                if ba['text'] == bb['text']: continue
                ox = min(A[2], B[2]) - max(A[0], B[0]); oy = min(A[3], B[3]) - max(A[1], B[1])
                if ox > 0 and oy <= 0:
                    vg = max(B[1] - A[3], A[1] - B[3]) / short * 100
                    if vg < 4: print(f"  stack gap '{ba['text'][:18]}' <-> '{bb['text'][:18]}': {vg:.1f}% of short side" + ("  *** OVERLAP/CRAMPED: move or shrink one" if vg < 2 else "  (tight)"))
                elif oy > 0 and ox <= 0:
                    hg = max(B[0] - A[2], A[0] - B[2]) / short * 100
                    if hg < 4: print(f"  side gap '{ba['text'][:18]}' <-> '{bb['text'][:18]}': {hg:.1f}% of short side" + ("  *** OVERLAP/CRAMPED: move or shrink one" if hg < 2 else "  (tight)"))
    print(f"\nworst side margin over sampled moments: {worst_m * 100:.1f}% of width (rule: >=3%; stacking air >=2% of short side; no negative gaps)")

def _frame_of(R, P, C, t):
    """render comp C itself (not the main wrapper) at time t"""
    import skia
    w, h = int(round(C['w'] * R.k / 2) * 2), int(round(C['h'] * R.k / 2) * 2); s = skia.Surface(w, h); c = s.getCanvas()
    c.clear(skia.Color4f(*C['bg'], 1)); c.scale(w / C['w'], h / C['h']); R.draw(c, C, t, s, R.k); return s.makeImageSnapshot()


def mix(P, film, out):
    C = P['comps'][str(P['main'])]; N = int(C['dur'] * 48000); X = np.zeros((N, 2)); n = 0; from render import Renderer; v = Renderer(P, {}).v
    for L in C['layers']:
        if not L['src'] or 'foot' not in L['src'] or not P['footage'][str(L['src']['foot'])]['audio'] or not L['audio']: continue
        with wave.open(P['footage'][str(L['src']['foot'])]['file']) as w: y = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels())[:, :2] / 32768.
        i = int(round(L['start'] * 48000)); j = max(0, -i); i = max(0, i); y = y[j:j + N - i]; p = L['p']['ADBE Audio Group']['kids']['ADBE Audio Levels']
        g = 10 ** (p['v'][0] / 20) if 'v' in p else np.interp(np.arange(len(y)) / 48000 + i / 48000, np.arange(len(p['s'])) / p['f'] + p['a'], [10 ** (s[0] / 20) for s in p['s']])[:, None]; X[i:i + len(y)] += y * g; n += 1
    pk = np.abs(X).max()
    if n: from sound import save; save(out, X / max(1, pk))
    return n, pk
def part(args): 
    film, k, fps, a, b, out, samples = args; from render import ffmpeg; P = json.loads((Path(film) / '.work' / 'project.json').read_text()); R = renderer(film, P, k, samples); p = None
    for i in range(a, b):
        im = R.frame(i / fps); 
        if p is None: p = subprocess.Popen([ffmpeg(), '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{im.width()}x{im.height()}', '-r', str(fps), '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
        import skia; p.stdin.write(im.toarray(colorType=skia.kRGBA_8888_ColorType).tobytes())
    p.stdin.close(); p.wait(); return out
def preview(film, k=.45, fps=None, out=None, samples=4):
    from render import ffmpeg; from multiprocessing import get_context
    film = Path(film); P, _ = sim(film); C = P['comps'][str(P['main'])]; fps = fps or min(24, C['fps']); n = int(round(C['dur'] * fps)); c = max(1, min(4, os.cpu_count() or 1)); t = film / '.work'; q = [n * i // c for i in range(c + 1)]; jobs = [(str(film), k, fps, q[i], q[i + 1], str(t / f'p{i}.mp4'), samples) for i in range(c)]
    with get_context('spawn').Pool(c) as pool: pool.map(part, jobs)
    (t / 'l.txt').write_text(''.join(f"file 'p{i}.mp4'\n" for i in range(c))); out = out or str(film / 'preview.mp4'); na, pk = mix(P, film, t / 'mix.wav'); au = ['-i', str(t / 'mix.wav'), '-c:a', 'aac', '-b:a', '160k', '-shortest'] if na else []
    subprocess.run([ffmpeg(), '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(t / 'l.txt'), *au, '-c:v', 'copy', '-movflags', '+faststart', out], check=True); print(out, f'{n} frames, {na} sounds, mix peak {pk:.2f}')
README = """{name}

1. Unzip this whole folder.
2. In After Effects: Edit (or After Effects) > Preferences > Scripting & Expressions > tick
   "Allow Scripts to Write Files and Access Network". One time only. It lets the script install the fonts.
3. File > Scripts > Run Script File... > choose BUILD.jsx from this folder.
4. When it says "The film is ready", the film is open and also in the Render Queue. Press Render.

If the script says a font is not in use: open the "fonts" folder, select all, right-click, Install. Restart After Effects, run BUILD.jsx again.
Keep the folder where it is: the project uses the files in "assets".
{w}x{h}, {fps} fps, {dur} s. After Effects 2020 or newer (2023 or newer recommended). preview.mp4 shows what to expect.
"""
def pack(film, out=None):
    film = Path(film).resolve(); import check; e, w, P = check.run(film)
    if e: sys.exit('not packed: fix the errors above')
    C = P['comps'][str(P['main'])]; W = {f'{a}|{b}': round(d / c, 4) for a, b, c, d in P['widths']}; txt, _ = build(film, False, W)
    if not (film / 'preview.mp4').exists() or (film / 'preview.mp4').stat().st_mtime < (film / 'film.jsx').stat().st_mtime: preview(film)
    used = {os.path.relpath(f['file'], film) for f in P['footage'].values()} | {os.path.relpath(os.path.join(os.path.dirname(f['file']), s), film) for f in P['footage'].values() for s in (f['seq'] or [])}
    out = out or str(film.parent / (film.name + '.zip')); n = film.name
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr(f'{n}/BUILD.jsx', txt); z.writestr(f'{n}/README.txt', README.format(name=C['name'], **{k: C[k] for k in ('w', 'h', 'fps', 'dur')})); z.write(film / 'preview.mp4', f'{n}/preview.mp4')
        for u in sorted(used): z.write(film / u, f'{n}/{u}')
        for f in usedfonts(film).values(): z.write(f, f'{n}/fonts/{f.name}')
    # run the packed copy itself, unpacked somewhere else
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        zipfile.ZipFile(out).extractall(d); q = Path(d) / n; m = json.loads((film / '.work' / 'meta.json').read_text()); m['media'] = media(q); (Path(d) / 'm.json').write_text(json.dumps(m)); r = subprocess.run([node(), str(H / 'sim.js'), str(q / 'BUILD.jsx'), str(Path(d) / 'm.json'), str(Path(d) / 'p.json')], capture_output=True, text=True); s = json.loads(r.stdout.strip().split('\n')[-1])
        if not s['ok'] or s['log'] or not any('ready' in a for a in s['alerts']): sys.exit(f'the packed script fails: {s}')
    print(f'PACKED {out} ({os.path.getsize(out) / 1e6:.1f} MB), and the script inside it ran clean.')
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('cmd'); p.add_argument('film'); p.add_argument('rest', nargs='*'); p.add_argument('--from', dest='src'); p.add_argument('--n', type=int, default=24); p.add_argument('--t0', type=float); p.add_argument('--t1', type=float); p.add_argument('--out'); p.add_argument('--k', type=float, default=.45); p.add_argument('--fps', type=float); p.add_argument('--fast', action='store_true'); a = p.parse_args(); f = Path(a.film)
    if a.cmd == 'new':
        if (f / 'film.jsx').exists(): sys.exit(f'{f} already has a film.jsx')
        if a.src: shutil.copytree(ROOT / 'templates' / a.src, f, dirs_exist_ok=True, ignore=shutil.ignore_patterns('.work', '*.mp4', 'sheet.png')); print('copied template', a.src, 'to', f)
        else: (f / 'assets' / 'sound').mkdir(parents=True, exist_ok=True); (f / 'fonts').mkdir(exist_ok=True); shutil.copy(ROOT / 'engine' / 'starter.jsx', f / 'film.jsx'); print('new film in', f)
    elif a.cmd == 'font': [print(f'{s}  ->  {psname(getfont(f, s))}') for s in a.rest]
    elif a.cmd == 'check': import check; sys.exit(1 if check.run(f, fast=a.fast)[0] else 0)
    elif a.cmd == 'sheet': sheet(f, a)
    elif a.cmd == 'frame': P, _ = sim(f); o = a.out or str(f / 'frame.png'); png(renderer(f, P, a.k).frame(float(a.rest[0]))).save(o); print(o)
    elif a.cmd == 'preview': preview(f, a.k, a.fps, a.out)
    elif a.cmd == 'pack': pack(f, a.out)
    elif a.cmd == 'depth': depthsheet(f, a)
    elif a.cmd == 'measure': measure(f, a)
    else: sys.exit(__doc__)
if __name__ == '__main__': main()
