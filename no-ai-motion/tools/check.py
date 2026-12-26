"""Quality rules for a film: runs the script in the strict stand-in, then looks at keys, text and pictures.
ERROR = must be fixed, pack refuses. WARN = look at that moment and decide. A deliberate exception: write  // ok: <part of the message>  in film.jsx."""
import json, math, re, sys
from pathlib import Path
import numpy as np
LINK = {'ADBE Position', 'ADBE Scale', 'ADBE Rotate Z', 'ADBE Rotate X', 'ADBE Rotate Y', 'ADBE Anchor Point', 'ADBE Opacity'}
EMOJI = re.compile('[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B50\u2B55\uFE0F]')
def props(n, mn=''):
    if isinstance(n, dict):
        if 'keys' in n and 's' in n: yield mn, n
        for k in ('kids',):
            for m, c in (n.get(k) or {}).items(): yield from props(c, m)
        for c in n.get('list') or []: yield from props(c, c.get('mn', ''))
def lum(c): c = np.asarray(c[:3], float); c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4); return float(c @ [.2126, .7152, .0722])
def spans(T, step, tol=1.6):
    out = []
    for t in T:
        if out and t - out[-1][1] <= step * tol: out[-1][1] = t
        else: out.append([t, t])
    return out
def run(film, fast=False, collect=None):
    import mo, skia
    film = Path(film); E, W = [], []; src = (film / 'film.jsx').read_text('utf-8'); ok = [m.strip() for m in re.findall(r'//\s*ok:\s*(.+)', src)]
    P, res = mo.sim(film); C = P['comps']; M = C[str(P['main'])]; w, h, dur = M['w'], M['h'], M['dur']; short = min(w, h)
    def add(L, m):
        if not any(o in m for o in ok) and m not in L: L.append(m)
    for m in P['log']: add(E, 'log: ' + str(m))
    BLIND = {'CC Radial Fast Blur': 'zoomblur', 'ADBE Radial Blur': 'radialblur', 'CC Light Sweep': 'sweep', 'ADBE Bevel Alpha': 'bevel', 'ADBE Optics Compensation': 'lens', 'ADBE Tile': 'tile', 'ADBE Geometry2': 'move', 'ADBE Fractal Noise': 'fractal'}
    for c in C.values():
        for L in c['layers']:
            for e in L['p'].get('ADBE Effect Parade', {}).get('list', []):
                if e['mn'] in BLIND: add(W, f'the preview does not show the effect "{BLIND[e["mn"]]}" (layer "{L["name"]}"): only After Effects draws it')
    # ---------------- options the engine does not know (a typing mistake is silent in JavaScript)
    H = Path(__file__).resolve().parent.parent / 'engine'; know = set(re.findall(r'\w+', (H / 'mg.jsx').read_text() + (H / 'moves.jsx').read_text() + (H / 'stage.jsx').read_text() + ((H / 'depth.jsx').read_text() if (H / 'depth.jsx').exists() else ''))); bare = re.sub(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"", "''", re.sub(r'/\*.*?\*/|//[^\n]*', '', src, flags=re.S))
    roles = set(re.findall(r'(\w+)\s*:', ' '.join(re.findall(r'\bvar \w+ = \{([^}]*)\}', bare)))) | set(re.findall(r'(\w+)\s*:', ' '.join(re.findall(r'fonts\s*:\s*\{([^}]*)\}', bare))))
    for k in sorted(set(re.findall(r'[{,]\s*([A-Za-z_]\w*)\s*:', bare))):
        if k not in know and k not in roles and not re.search(r'[.]' + k + r'\b', bare): add(E, f'unknown option "{k}" in film.jsx: the engine ignores it. Check the spelling in references/engine.md')
    # ---------------- keys
    fonts = set()
    for c in C.values():
        for L in c['layers']:
            if L['kind'] == 'audio' or (L['src'] and 'foot' in (L['src'] or {}) and P['footage'][str(L['src']['foot'])]['audio']): continue
            for mn, p in props(dict(kids=L['p'])):
                K = p['keys']
                for a, b in zip(K, K[1:]):
                    if a[1] == b[1] or a[3] == 'H': continue
                    if (a[3] == 'L' or b[2] == 'L') and b[0] - a[0] > 2.5 / c['fps']: add(E, f'not eased: {c["name"]} / {L["name"]} / {mn} at {a[0]:.2f}s. Use MG.keys or .anim, they set real speed curves'); break
                    if mn in ('ADBE Position', 'ADBE Anchor Point') and isinstance(a[1], list) and a[5] and b[4] and abs(a[5] - 30) < .5 and abs(b[4] - 30) < .5 and b[0] - a[0] < .6 and math.dist(a[1][:2], b[1][:2]) > .25 * w and L['kind'] != 'null': add(W, f'constant speed on a big fast move: {c["name"]} / {L["name"]} at {a[0]:.2f}s. "drift" is only for slow creep; use "io" or "out"')
            if L['kind'] == 'shape':
                g = (L['p'].get('ADBE Root Vectors Group') or {}).get('list') or []
                if len(g) == 1 and not list(props(dict(kids=L['p']))) and L['par'] is None and L['matte'] is None and L['on']:
                    v = g[0]['kids']['ADBE Vectors Group']['list']; pa = [q for q in v if q['mn'] == 'ADBE Vector Shape - Group']; re_ = [q for q in v if q['mn'] == 'ADBE Vector Shape - Rect']
                    if pa and len(pa) == 1 and not any(q['mn'] == 'ADBE Vector Graphic - Fill' for q in v):
                        s = pa[0]['kids']['ADBE Vector Shape'].get('v'); 
                        if s and not s['closed'] and len(s['vertices']) == 2: add(E, f'unnecessary line: "{L["name"]}" in {c["name"]} never moves and points at nothing. Remove it')
                    if re_:
                        s = re_[0]['kids']['ADBE Vector Rect Size'].get('v')
                        if s and min(s) < .012 * short and max(s) > 8 * min(s): add(E, f'unnecessary line: "{L["name"]}" in {c["name"]}. Separate things with space, not with rules')
            if L['kind'] == 'text':
                d = L['p']['ADBE Text Properties']['kids']['ADBE Text Document']; D = d['v'] if 'v' in d else d['k'][0][1]; s = D['text']; fonts.add(D['font'].split('-')[0])
                if EMOJI.search(s): add(E, f'emoji in text "{s}": draw it (svg.py) or leave it out')
                if re.fullmatch(r'\s*0\d[.)]?\s*', s): add(E, f'numbering "{s}": remove it')
                if s.strip() and not re.search(r'[^\W_]', s) and L['on'] and s.strip() not in '?!&%': add(E, f'decoration made of characters "{s}": remove it')
    if len(fonts) > 4: add(W, f'{len(fonts)} type families: {", ".join(sorted(fonts))}. Two or three are enough')
    # ---------------- text on the screen, every 0.1 s
    fw = mo.renderer(film, P, 1, 1); step = .1; R = {}; words = {}; import skia as sk
    def seen(L, t):
        o = fw.tr(L, 'ADBE Opacity', t) / 100
        if L['kind'] == 'text':
            d = fw.v(L['p']['ADBE Text Properties']['kids']['ADBE Text Document'], t); n = max(1, len(d['text'].split())); by = {1: len(d['text']), 2: len(re.sub(r'\s', '', d['text'])), 3: n, 4: d['text'].count('\r') + 1}
            for S, pr in fw.animators(L, t):
                if pr.get('ADBE Text Opacity', 100) < 50 and S: k = [sum(fw.amount(q, i, by[q['by']]) for q in S) for i in range(by[S[0]['by']])]; o *= 1 - float(np.clip(np.mean(k or [0]), 0, 1))
        return o
    def walk(cid, t, A, op, deep, path):
        c = C[str(cid)]; cam = fw.cam(c, t); top = None
        for L in c['layers']:
            if not L['on'] or not (L['in'] <= t + 1e-6 < L['out']) or L['kind'] in ('null', 'camera', 'audio', 'light') or L['name'].startswith(('side ', 'shadow of ')): continue
            sub = L['src'] and 'comp' in L['src']
            if not sub and L['kind'] != 'text': continue
            if deep == 0 and sub:
                if top is not None: continue
                top = L
            o = op * seen(L, t); 
            if o < .02: continue
            m = A @ fw.screen(c, L, t, cam)[0]
            if sub:
                if L['w'] >= 0: walk(L['src']['comp'], t - L['start'], m, o, deep + 1, path + (L['i'],))
                continue
            d = fw.v(L['p']['ADBE Text Properties']['kids']['ADBE Text Document'], t); z = d['fontSize']; f = sk.Font(fw.face(d['font']), z); ls = d['text'].replace('\x03', '\r').split('\r'); lead = z * 1.2 if d['autoLeading'] else d['leading']; B = []; Q = []
            pth = fw.v(L['p']['ADBE Text Properties']['kids']['ADBE Text Path Options']['kids']['ADBE Text Path'], t)
            for i, s in enumerate(ls):
                if not s.strip(): continue
                sh = fw.shape(d['font'], s); ww = (sh[-1][1] + sh[-1][3]) * z + d['tracking'] / 1000 * z * len(s); x0 = {7413: 0, 7414: -ww, 7415: -ww / 2}[d['justification']]; q = m @ np.array([[x0, x0 + ww, x0 + ww, x0], [i * lead - z * .7] * 2 + [i * lead + z * .05] * 2, [1, 1, 1, 1.]]); q = q[:2] / q[2]; B.append((q[0].min(), q[1].min(), q[0].max(), q[1].max())); Q.append(tuple(zip(q[0].tolist(), q[1].tolist())))
            if not B: continue
            q = m @ np.array([[0, 0], [0, -z], [1, 1.]]); q = q[:2] / q[2]; key = (path, cid, L['i']); R.setdefault(key, []).append(dict(t=T, o=o, z=float(math.dist(q[:, 0], q[:, 1])), B=B, s=d['text'].replace('\r', ' ').strip(), sc=c['name'], c=d['fillColor'], path=bool(pth), ls=len(ls), Q=Q))
            if collect is not None: collect.setdefault(round(T, 3), []).append({'text': d['text'].replace('\r', ' ').strip(), 'B': B, 'o': o, 'z': float(math.dist(q[:, 0], q[:, 1])), 'sc': c['name'], 'ls': len(ls), 'Q': Q})
    for i in range(int(dur / step)): T = round(i * step + .02, 3); walk(P['main'], T, np.eye(3), 1., 0, ())
    # last word a text shows (digit strips, repeated copies) is not judged for reading
    contrast = []; rows = {}; rowsF = {}
    for key, V in R.items():
        s = V[0]['s']; n = len(s.split()); name = f'"{s[:34]}" ({V[0]["sc"]})'; ghost = 'ghost' in name or P['comps'][str(key[1])]['layers'][key[2]]['name'].startswith('back ') or max(v['o'] for v in V) < .75 or V[0]['ls'] > 4 or re.fullmatch(r'[\d ]+', s)
        full = []; rest = []
        for a, b in zip(V, V[1:] + V[-1:]):
            u = (min(x[0] for x in a['B']), min(x[1] for x in a['B']), max(x[2] for x in a['B']), max(x[3] for x in a['B'])); v = (min(x[0] for x in b['B']), min(x[1] for x in b['B']), max(x[2] for x in b['B']), max(x[3] for x in b['B']))
            a['u'] = u; inside = u[0] >= -.004 * w and u[2] <= 1.004 * w and u[1] >= 0 and u[3] <= h; a['in'] = inside; still = max(abs(p - q) for p, q in zip(u, v)) < .012 * w; a['rest'] = still and a['o'] > .8
            vis = (min(w, u[2]) - max(0, u[0])) * (min(h, u[3]) - max(0, u[1])) / max(1, (u[2] - u[0]) * (u[3] - u[1])) if u[2] > 0 and u[0] < w and u[3] > 0 and u[1] < h else 0
            if a['o'] > .8 and vis > .75: full.append(a['t'])
            if a['rest'] and inside: rest.append(a)
            if a['rest'] and vis > .5: rows.setdefault(a['t'], []).append((key, a, s, n, ghost))
            if a['o'] > .8 and vis > .75: rowsF.setdefault(a['t'], []).append((key, a, s, n, ghost))
        deep = len(key[0]) > 1                                          # text on a prop (a poster, a screen) is part of a picture
        if ghost: continue
        seenmax = [a for a in V if a['o'] > .8 and a['u'][2] > 0 and a['u'][0] < w and a['u'][3] > 0 and a['u'][1] < h]
        if not seenmax: continue
        z = max(a['z'] for a in seenmax) / short
        if z < .024: add(E, f'text too small: {name} is {z * short:.0f}px of {short}. Nobody reads it on a phone; make it 2x or remove it')
        elif z < .036 and not deep: add(W, f'small text: {name} is {z * short:.0f}px of {short}')
        if deep: continue
        if not rest and len(seenmax) > 5 and not V[0]['path']: add(W, f'never complete in the frame at rest: {name}, {seenmax[0]["t"]:.1f}-{seenmax[-1]["t"]:.1f}s')
        if rest:
            m = min(min(a['u'][0], w - a['u'][2]) for a in rest) / w; a = min(rest, key=lambda a: min(a['u'][0], w - a['u'][2]))
            if m < .022 and n * a['z'] > 0 and (a['u'][2] - a['u'][0]) < .97 * w: add(W, f'too close to the edge: {name} at {a["t"]:.1f}s ({m * 100:.1f}% margin, use 5% or more)')
            if m < .006 and n * a['z'] > 0 and (a['u'][2] - a['u'][0]) < .97 * w: add(E, f'margin: {name} at {a["t"]:.1f}s is {m * 100:.1f}% from the edge — it touches the frame on screen. Pull it in to 3-5% (measured, see references/geometry.md, spacing)')
            if len(full) * step < .12 * n + .1: add(W, f'too short to read: {name}, {n} words, readable for {len(full) * step:.1f}s')
            contrast.append((rest[len(rest) // 2], name))
    has_cam = any(L['kind'] == 'camera' for c in C.values() for L in c['layers'])
    def _area(poly):
        return abs(sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly)))) / 2 if len(poly) > 2 else 0
    def _clip(poly, a, b, sgn):
        def cr(p): return sgn * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]))
        def inter(p, q):
            d1, d2 = cr(p), cr(q); t = d1 / (d1 - d2) if d1 != d2 else 0
            return (p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]))
        out = []
        for i in range(len(poly)):
            cur, prv = poly[i], poly[i - 1]
            if cr(cur) >= -1e-9:
                if cr(prv) < -1e-9: out.append(inter(cur, prv))
                out.append(cur)
            elif cr(prv) >= -1e-9: out.append(inter(cur, prv))
        return out
    def _ovl(q1, q2):
        # intersection area of two convex screen quads (Sutherland-Hodgman); winding-normalised
        def sgn(q): return 1 if sum(q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1] for i in range(4)) >= 0 else -1
        poly = list(q1)
        for i in range(4):
            poly = _clip(poly, q2[i], q2[(i + 1) % 4], sgn(q2))
            if not poly: return 0.0
        return _area(poly)
    over = {}; tight = {}
    for t, Q in rows.items():
        k = sum(q[3] for q in Q if not q[4] and len(q[0][0]) < 2)
        if k > 22: words.setdefault('w', []).append(t)
        for i in range(len(Q)):
            for j in range(i + 1, len(Q)):
                a, b = Q[i], Q[j]
                if a[4] or b[4] or a[2] == b[2] or a[0][0][:1] != b[0][0][:1] or len(a[0][0]) > 1 or len(b[0][0]) > 1: continue
                for x in a[1].get('Q', ()): 
                    for y in b[1].get('Q', ()):
                        ia = _ovl(x, y); mn = min(_area(x), _area(y))
                        if ia > .1 * mn: over.setdefault((a[2][:30], b[2][:30]), []).append((t, ia / max(1, mn)))
    # cramped neighbours: two resting texts that stack or sit side by side with almost no air between them
    for t, Q in rows.items():
        Q2 = [q for q in Q if not q[4] and len(q[0][0]) < 2]
        for i in range(len(Q2)):
            for j in range(i + 1, len(Q2)):
                a, b = Q2[i], Q2[j]
                if a[2] == b[2]: continue
                for x in a[1]['B']:
                    for y in b[1]['B']:
                        ox = min(x[2], y[2]) - max(x[0], y[0])
                        if ox < .3 * min(x[2] - x[0], y[2] - y[0]): continue
                        vg = max(y[1] - x[3], x[1] - y[3])
                        if 0 <= vg < .02 * short: tight.setdefault((a[2][:30], b[2][:30]), []).append(t)
    for (a, b), t in over.items():
        if len(t) > 2:
            mx = max(f for _, f in t); dur = t[-1][0] - t[0][0]
            if (mx > .3 and dur >= .5) or (mx > .5 and dur >= .3): add(E, f'words collide: "{a}" and "{b}" overlap {mx * 100:.0f}% of the smaller at {t[0][0]:.1f}s. Move one, shrink one, or let one leave first (see references/geometry.md, spacing)')
            else: add(W, f'text on text: "{a}" and "{b}" at {t[0][0]:.1f}-{t[-1][0]:.1f}s')
    collided = {pp for pp, tt in over.items() if len(tt) > 2 and max(f for _, f in tt) > .3 and tt[-1][0] - tt[0][0] >= .5}
    overF = {}
    for t, Q in rowsF.items():
        for i in range(len(Q)):
            for j in range(i + 1, len(Q)):
                a, b = Q[i], Q[j]
                if a[4] or b[4] or a[2] == b[2] or a[0][0][:1] != b[0][0][:1] or len(a[0][0]) > 1 or len(b[0][0]) > 1: continue
                if max(a[1]['z'], b[1]['z']) > 2.2 * max(1e-6, min(a[1]['z'], b[1]['z'])): continue   # very different screen sizes = different depth bands: projected overlap through a set (occluders between them) is not a visible collision; the rest-based gate above still judges a settled camera
                for x in a[1].get('Q', ()):
                    for y in b[1].get('Q', ()):
                        ia = _ovl(x, y); mn = min(_area(x), _area(y))
                        if ia > .3 * mn: overF.setdefault((a[2][:30], b[2][:30]), []).append((t, ia / max(1, mn)))
    for (a, b), t in overF.items():
        if len(t) < 3 or (a, b) in collided: continue
        # only a sustained, unbroken overlap counts: brief clusters while words fly to their places (or pass behind a set wall) are staging, not collisions
        run0 = t[0][0]; best = (t[0][0], t[0][0])
        for k in range(1, len(t)):
            if t[k][0] - t[k - 1][0] > step * 1.5: run0 = t[k][0]
            if t[k][0] - run0 > best[1] - best[0]: best = (run0, t[k][0])
        if best[1] - best[0] >= .5:
            mx = max(f for tt, f in t if best[0] <= tt <= best[1])
            if has_cam: add(W, f'words overlap on screen while the camera moves: \"{a}\" and \"{b}\" cover {mx * 100:.0f}% of the smaller together {best[0]:.1f}-{best[1]:.1f}s. In a set this is often staging behind a wall — confirm on the sheet that no pile is actually visible (references/geometry.md, spacing)')
            else: add(E, f'words collide on screen: \"{a}\" and \"{b}\" overlap {mx * 100:.0f}% of the smaller, both fully visible together {best[0]:.1f}-{best[1]:.1f}s. Move one, shrink one, or let one leave first (see references/geometry.md, spacing)')
    for (a, b), t in tight.items():
        if len(t) > 2: add(W, f'cramped spacing: "{a}" and "{b}" rest almost touching at {t[0]:.1f}s. Give stacked lines at least ~2% of the short side of air (references/geometry.md, spacing)')
    for a, b in spans(sorted(words.get('w', [])), step): add(W, f'more than 22 words on screen at {a:.1f}-{b:.1f}s')

    # ---------------- depth & geometry (stage films): judged on the baked project, at sampled moments
    # A stage film is one that uses ST (or has floor/doorway layers). Flat camera films are left alone:
    # their coordinates are screen pixels, not a room. Rules are in references/geometry.md.
    if 'ST.' in src:
        def wpos(Cd, L, t):
            m = fw.world(Cd, L, t); return (m @ np.array([0., 0., 0., 1.]))[:3]
        def gate_shape(L):
            try:
                for q in L['p']['ADBE Root Vectors Group']['list'][0]['kids']['ADBE Vectors Group']['list']:
                    if q['mn'] == 'ADBE Vector Shape - Group': return q['kids']['ADBE Vector Shape'].get('v')
            except Exception: return None
            return None
        for Cd in C.values():
            cams = [L for L in Cd['layers'] if L['kind'] == 'camera' and L['on']]
            if not cams: continue
            cam = cams[0]; floors = [L for L in Cd['layers'] if L['name'].startswith('floor')]
            if not floors and not any(L['name'].startswith('doorway') for L in Cd['layers']): continue
            tA, tB = cam['in'], min(cam['out'], Cd['dur'])
            ts = [tA + i * .1 for i in range(int((tB - tA) / .1) + 1)] or [tA]
            P_ = []
            for t in ts:
                try: P_.append((t, wpos(Cd, cam, t)))
                except Exception: pass
            if floors and P_:
                bad = [(t, p) for t, p in P_ if p[1] > -100]
                if bad: add(E, f'stage camera under the floor at {bad[0][0]:.1f}s (y={bad[0][1][1]:.0f}; the floor is y=0, keep the camera at y <= -100). See references/geometry.md')
            co = cam['p']['ADBE Camera Options Group']['kids']
            try: dofs = [fw.v(co['ADBE Camera Depth of Field'], t) for t in ts[::5]]
            except Exception: dofs = [1]
            if dofs and max(dofs) < .5: add(E, f'no depth of field in "{Cd["name"]}": the stage camera must have Depth of Field on, or nothing reads as near/far. Use ST.camera + cam.fly')
            if P_:
                A = np.array([p for _, p in P_]); travel = float(np.max(A.max(0) - A.min(0)))
                if travel < 250: add(W, f'the camera barely moves in "{Cd["name"]}" (travel {travel:.0f}px): a stage film is one flight, not a poster')
                sp = [float(np.linalg.norm(P_[i + 1][1] - P_[i][1])) / max(.01, P_[i + 1][0] - P_[i][0]) for i in range(len(P_) - 1)]
                low = [P_[i][0] for i, v in enumerate(sp) if v < 3]
                for a2, b2 in spans(low, .1):
                    if b2 - a2 > 1.8 and b2 < Cd['dur'] - 1.5: add(W, f'the camera is fully stopped at {a2:.1f}-{b2:.1f}s: linger (g=0.55) or keep creeping, do not park mid-film')
                try: fds = [fw.v(co['ADBE Camera Focus Distance'], t) for t in ts[::5]]
                except Exception: fds = []
                if fds and max(A[:, 2]) - min(A[:, 2]) > 800 and (max(fds) - min(fds)) < .03 * max(1, max(fds)):
                    add(W, f'focus never moves in "{Cd["name"]}" while the camera travels {max(A[:,2])-min(A[:,2]):.0f}px in z: pull focus to the word being read (cam.fly focus / ST.flight)')
            # depth of the set itself
            spreads = []
            for t in ts[::5]:
                zs = []
                for L in Cd['layers']:
                    if not L['on'] or not L['three'] or L['kind'] in ('null', 'camera', 'light') or L['name'].startswith(('side ', 'shadow of ')): continue
                    if not (L['in'] <= t + 1e-6 < L['out']): continue
                    try: zs.append(wpos(Cd, L, t)[2])
                    except Exception: pass
                if len(zs) > 4: spreads.append(max(zs) - min(zs))
            if spreads and max(spreads) < 800: add(W, f'the set in "{Cd["name"]}" is flat: layers span only {max(spreads):.0f}px in z. Rooms are ~3000 deep; give subjects separated depths')
            # lamps: shadows need ambient, or shadows render black
            lights = [L for L in Cd['layers'] if L['kind'] == 'light' and L['on']]
            if not lights: add(W, f'no lamps in "{Cd["name"]}": a lit set needs at least one spot and a low ambient')
            else:
                def lval(L, n, t, d=0):
                    g = L['p'].get('ADBE Light Options Group', {}).get('kids', {}); q = g.get('ADBE ' + n); return fw.v(q, t) if q else d
                shadowed = any(lval(L, 'Casts Shadows', t) and lval(L, 'Light Intensity', t) > 2 for L in lights for t in ts[::10])
                ambient = any(L.get('ltype') == 4415 for L in lights)
                if shadowed and not ambient: add(W, 'shadow lamps but no ambient light in "' + Cd['name'] + '": unlit sides go pure black. Add an ambient lamp at power 7-34')
            # thick type must actually be thick
            sides = {}
            for L in Cd['layers']:
                if L['name'].startswith('side '): sides[L['name'].split(' ', 2)[-1]] = sides.get(L['name'].split(' ', 2)[-1], 0) + 1
            for L in Cd['layers']:
                if L['kind'] == 'null' and L['name'].endswith(' block'):
                    wname = L['name'][:-6]
                    if sides.get(wname, 0) < 3 and not wname.startswith(('step', 'pillar', 'box')): add(W, f'"{wname}" has no thickness ({sides.get(wname,0)} side copies): in a lit set words are ST.block, not flat text')
            # the camera must go through doorways, not through walls
            if P_:
                for L in Cd['layers']:
                    if not L['name'].startswith('doorway'): continue
                    v = gate_shape(L)
                    if not v or len(v.get('vertices', [])) < 6: continue
                    sc = fw.tr(L, 'ADBE Scale', L['in'])
                    if abs((sc[0] if isinstance(sc, list) else sc) - 100) > 1: continue
                    ry = fw.tr(L, 'ADBE Rotate Y', L['in'])
                    if abs(ry) > 1: continue
                    hole = v['vertices'][4:]; hx = [q[0] for q in hole]; top = min(q[1] for q in hole); dz = wpos(Cd, L, L['in'])[2]; gx = wpos(Cd, L, L['in'])[0]
                    for (t1, p1), (t2, p2) in zip(P_, P_[1:]):
                        if (p1[2] - dz) * (p2[2] - dz) < 0 and p2[2] != p1[2]:
                            f = (dz - p1[2]) / (p2[2] - p1[2]); x = p1[0] + (p2[0] - p1[0]) * f; y = p1[1] + (p2[1] - p1[1]) * f; tt = t1 + (t2 - t1) * f
                            if not (L['in'] <= tt < L['out']): continue
                            if x < gx + min(hx) - 80 or x > gx + max(hx) + 80 or y < top - 30 or y > -30:
                                add(W, f'the camera passes the wall beside "{L["name"]}" at {tt:.1f}s (through x={x:.0f}, y={y:.0f}; the doorway is x {gx+min(hx):.0f}..{gx+max(hx):.0f}, top y={top:.0f}). Fix the flight waypoints or use ST.flight')
                            break
    if not fast:
        # ---------------- the pictures
        lo = mo.renderer(film, P, 200 / max(w, h) if w > h else 130 / w, 1); last = None; dead, empty, F = [], [], []
        for i in range(int(dur * 10)):
            t = i / 10; im = np.asarray(mo.png(lo.frame(t)), np.float32); g = im.mean(2); F.append(g.mean())
            if np.abs(im - np.median(im, axis=(0, 1))).max(2).__gt__(26).mean() < .002: empty.append(t)
            if last is not None and np.abs(im - last).mean() < .035: dead.append(t)
            last = im
        for a, b in spans(dead, .1):
            if b - a > 1.2: add(W if b - a < 2.5 or b > dur - .3 else E, f'nothing moves at {a:.1f}-{b:.1f}s. Keep a slow camera creep')
        for a, b in spans(empty, .1):
            if a == 0: add(W, f'the first frame is empty (until {b:.1f}s). It is also the thumbnail: start inside the action')
            elif b - a >= .35: add(W, f'empty frame at {a:.1f}-{b:.1f}s')
        F = np.array(F)
        d = np.diff(F); fl = [i for i in range(1, len(d)) if d[i] * d[i - 1] < 0 and min(abs(d[i]), abs(d[i - 1])) > 50]
        if any(sum(1 for q in fl if p <= q < p + 10) > 5 for p in fl): add(W, 'more than 3 strong flashes in one second: unsafe for photosensitive viewers')
        mid = mo.renderer(film, P, 540 / max(w, h), 1); cache = {}
        for a, name in contrast:
            t = a['t']; im = cache.get(t)
            if im is None: im = cache[t] = np.asarray(mo.png(mid.frame(t)), float) / 255
            k = im.shape[1] / w; u = [int(v * k) for v in a['u']]; p = 5; y0, y1, x0, x1 = max(0, u[1] - p), min(im.shape[0], u[3] + p), max(0, u[0] - p), min(im.shape[1], u[2] + p); q = im[y0:y1, x0:x1]
            if q.size < 60: continue
            ring = np.concatenate([q[:3].reshape(-1, 3), q[-3:].reshape(-1, 3), q[:, :3].reshape(-1, 3), q[:, -3:].reshape(-1, 3)]); b = lum(np.median(ring, 0)); c = max((lum(np.percentile(q.reshape(-1, 3), pc, axis=0)) for pc in (1, 99)), key=lambda v: abs(v - b)); r = (max(b, c) + .05) / (min(b, c) + .05)
            if r < 2.4: add(W, f'weak contrast: {name} at {t:.1f}s ({r:.1f}:1)')
        n, pk = mo.mix(P, film, film / '.work' / 'mix.wav')
        if not n: add(W, 'no sound: add music and effects (sound.py)')
        elif pk > 1.0: add(W, f'the sound clips (peak {pk:.2f}). Lower the music or the loudest effect by {20 * math.log10(pk) + .5:.0f} dB')
    print(f'{film.name}: {res["comps"]} compositions, {res["layers"]} layers, {dur:g} s'); [print('ERROR', m) for m in E]; [print('WARN ', m) for m in W]; print('CHECK FAILED' if E else 'CHECK OK' + (f' ({len(W)} to look at)' if W else '')); return E, W, P
