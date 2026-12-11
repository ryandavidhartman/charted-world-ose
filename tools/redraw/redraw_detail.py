#!/usr/bin/env python3
"""Redraw a detailed hex map (terrain per hex) in the Charted World house style.

Reads what extract_detail.py measured from a scanned map (the hex lattice, each hex's terrain,
the land and water, the rivers' centre lines, the border) and draws a new map: cream paper,
a soft tint per terrain, hand-drawn-looking ink symbols (trees, hills, peaks, tufts), a faint
hex grid, blue-ink rivers, brown roads, a dark red national border (dashed at sea), our own
settlement marks, Uncial and EB Garamond lettering, a compass, a scale bar and a title band.
Nothing of the source's artwork is copied: only where things are.

    python3 redraw_detail.py <work dir> <spec.json> <out.png>

The work dir holds panel.png's measurements: lattice.json, hexes_cls.json (terrain per hex in
't'), valdren_hexes.json (the hexes inside the national border), water.npy, river_skel.npy.
"""
import json, math, os, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

work, spec_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
spec = json.load(open(spec_path))
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FONTS = {k: v if v.startswith('/') else f'{ROOT}/{v}' for k, v in spec['fonts'].items()}
C = spec['colors']; PAPER = tuple(C['paper']); INK = tuple(C['ink'])
cx0, cy0, cx1, cy1 = spec['crop']
SS = spec.get('supersample', 2)
K = spec['scale'] * SS                                  # canvas pixels per panel pixel
MW, MH = round((cx1 - cx0) * K), round((cy1 - cy0) * K)
PAD, BAND = round(14 * K), round(64 * K)              # frame margin, title band
CW, CH = MW + 2 * PAD, MH + PAD + BAND
def P(x, y):                                           # panel pixel -> canvas pixel
    return ((x - cx0) * K + PAD, (y - cy0) * K + BAND)

lat = json.load(open(f'{work}/lattice.json')); A, B, O = (np.array(lat[k], float) for k in 'abo')
hexes = json.load(open(f'{work}/hexes_cls.json'))
T = {(h['i'], h['j']): h.get('t', '?') for h in hexes}
CEN = {(h['i'], h['j']): (h['x'], h['y']) for h in hexes}
INSIDE = {tuple(k) for k in json.load(open(f'{work}/valdren_hexes.json'))}
NB = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]

# terrain under labels, icons and the title scroll: the commonest terrain among the neighbours
for _ in range(3):
    for k, t in list(T.items()):
        if t == '?':
            ns = [T.get((k[0] + a, k[1] + b)) for a, b in NB]
            ns = [n for n in ns if n and n != '?']
            if ns: T[k] = max(set(ns), key=ns.count)

def centre(i, j): return O + i * A + j * B
nb_vec = sorted([A, B, B - A, -A, -B, A - B], key=lambda v: math.atan2(v[1], v[0]))
VERTS = [(nb_vec[k] + nb_vec[(k + 1) % 6]) / 3 for k in range(6)]

def hex_index(px, py):
    M = np.linalg.inv(np.column_stack([A, B]))
    u, v = M @ np.vstack([px - O[0], py - O[1]])
    fu, fv = np.floor(u), np.floor(v)
    best = np.full(u.shape, np.inf); bi = np.zeros(u.shape, int); bj = np.zeros(u.shape, int)
    for di in (0, 1, -1, 2):
        for dj in (0, 1, -1, 2):
            ci, cj = fu + di, fv + dj
            cx, cy = O[0] + ci * A[0] + cj * B[0], O[1] + ci * A[1] + cj * B[1]
            d = (cx - px) ** 2 + (cy - py) ** 2; m = d < best
            best[m], bi[m], bj[m] = d[m], ci[m], cj[m]
    return bi, bj

# ---- land and water, at canvas resolution ---------------------------------------------------
water = np.load(f'{work}/water.npy')
if spec.get('water_add'):                                # wide water the extraction took for river
    wa = np.zeros(water.shape, np.uint8)
    for poly in spec['water_add']:
        cv2.fillPoly(wa, [np.array(poly, np.int32)], 1)
    water = water | (wa > 0)
water = water[cy0:cy1, cx0:cx1].astype(np.float32)
water = cv2.GaussianBlur(water, (0, 0), 3)
water = cv2.resize(water, (MW, MH), interpolation=cv2.INTER_LINEAR)
water = cv2.GaussianBlur(water, (0, 0), 2 * SS) > 0.5
land = ~water
# small land blobs standing on water hexes (the source's compass rose, lettering) become sea
from scipy import ndimage as nd
lab_, n_ = nd.label(land)
for q, sl in enumerate(nd.find_objects(lab_), 1):
    comp = lab_[sl] == q; area = comp.sum()
    if area > 0.25 * MW * MH: continue
    ys_, xs_ = np.nonzero(comp); ys_ = ys_[::50] + sl[0].start; xs_ = xs_[::50] + sl[1].start
    ii, jj = hex_index(xs_ / K + cx0, ys_ / K + cy0)
    w_ = np.mean([T.get((int(a), int(b))) == 'w' for a, b in zip(ii, jj)])
    if w_ > 0.5: land[lab_ == q] = False
water = ~land

# ---- terrain tints per hex ------------------------------------------------------------------
ys, xs = np.mgrid[0:MH, 0:MW]
px = xs.ravel() / K + cx0; py = ys.ravel() / K + cy0
step = 4                                                # classify on a coarse grid, then upscale
gy, gx = np.mgrid[0:MH:step, 0:MW:step]
bi, bj = hex_index(gx.ravel() / K + cx0, gy.ravel() / K + cy0)
fade = C['foreign_fade']
pal = {t: np.array(c, float) for t, c in C['terrain'].items()}
paper = np.array(PAPER, float); sea = np.array(C['sea'], float)
tint = np.zeros((gy.shape[0], gy.shape[1], 3))
inside_g = np.zeros(gy.shape, bool)
for n, (i, j) in enumerate(zip(bi, bj)):
    t = T.get((int(i), int(j)), 'c'); col = pal.get(t, pal['c'])
    ins = (int(i), int(j)) in INSIDE
    if not ins: col = col * (1 - fade) + paper * fade
    tint.flat[n * 3:n * 3 + 3] = col
    inside_g.flat[n] = ins
tint = cv2.resize(tint.astype(np.float32), (MW, MH), interpolation=cv2.INTER_NEAREST)
canvas = np.empty((CH, CW, 3), np.float32); canvas[:] = paper
mp = canvas[BAND:BAND + MH, PAD:PAD + MW]
mp[land] = tint[land]
mp[water] = sea
# ripple lines off the coast
dist = cv2.distanceTransform(water.astype(np.uint8), cv2.DIST_L2, 5)
for d0, a in ((5 * SS, 0.35), (10 * SS, 0.22), (15 * SS, 0.12)):
    ring = (dist > d0) & (dist <= d0 + 1.2 * SS)
    mp[ring] = mp[ring] * (1 - a) + np.array(C['river'], float) * a

img = Image.fromarray(canvas.clip(0, 255).astype(np.uint8))
d = ImageDraw.Draw(img, 'RGBA')

# ---- faint hex grid ----------------------------------------------------------------------------
for (i, j), (x, y) in CEN.items():
    if not (cx0 - 80 < x < cx1 + 80 and cy0 - 80 < y < cy1 + 80): continue
    c = centre(i, j)
    pts = [P(*(c + v)) for v in VERTS]
    d.line(pts + [pts[0]], fill=INK + (34,), width=max(1, round(0.6 * SS)))

# ---- rivers -------------------------------------------------------------------------------------
sk = np.load(f'{work}/river_skel.npy')[cy0:cy1, cx0:cx1]
land_small = cv2.resize(land.astype(np.uint8), (cx1 - cx0, cy1 - cy0), interpolation=cv2.INTER_NEAREST) > 0
labs, ns_ = nd.label(cv2.dilate(sk.astype(np.uint8), np.ones((5, 5), np.uint8)))
keep = np.zeros(ns_ + 1, bool)
for q in range(1, ns_ + 1):
    m_ = (labs == q) & sk
    if m_.sum() < 60 or land_small[m_].mean() <= 0.8: continue
    yq, xq = np.nonzero(m_); ii, jj = hex_index(xq + cx0, yq + cy0)
    if np.mean([T.get((int(a), int(b_))) == 'w' for a, b_ in zip(ii, jj)]) < 0.5: keep[q] = True
sk = sk & keep[labs]
rv = np.zeros((MH, MW), np.uint8)
yy, xx = np.nonzero(sk)
for x, y in zip(xx, yy):
    cv2.circle(rv, (int(x * K), int(y * K)), int(1.6 * SS), 255, -1)
for line in spec.get('rivers_add', []):
    pts = np.array([[(x - cx0) * K, (y - cy0) * K] for x, y in line], np.int32)
    cv2.polylines(rv, [pts], False, 255, int(3.2 * SS))
# bridge short gaps where lettering crossed a river
rv = cv2.morphologyEx(rv, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(9 * SS),) * 2))
rv = cv2.GaussianBlur(rv, (0, 0), 1.2 * SS) > 110
rv &= cv2.dilate(land.astype(np.uint8), np.ones((int(6 * SS),) * 2, np.uint8)) > 0
arr = np.asarray(img).copy()
sub = arr[BAND:BAND + MH, PAD:PAD + MW]
sub[rv] = C['river']
img = Image.fromarray(arr); d = ImageDraw.Draw(img, 'RGBA')

# ---- terrain symbols ----------------------------------------------------------------------------
TREE_FILL = (172, 196, 146); TREE_INK = (54, 82, 52)
HILL_INK = (112, 82, 52); MTN_FILL = (238, 228, 210); MTN_SHADE = (196, 176, 150); MTN_INK = (74, 58, 44)
TUFT_INK = (78, 104, 84)
U = K                                                    # one panel pixel in canvas pixels
def fadecol(c, inside):
    return c if inside else tuple(int(a * 0.45 + b * 0.55) for a, b in zip(c, PAPER))

def tree(x, y, s, inside):
    ink, fill = fadecol(TREE_INK, inside), fadecol(TREE_FILL, inside)
    w = max(1, round(1.1 * SS))
    d.line([(x, y + 4 * s), (x, y + 10 * s)], fill=ink, width=w)
    for ox, oy, r in ((-3.2, 1.5, 4.2), (3.2, 1.5, 4.2), (0, -2.5, 5.0)):
        d.ellipse((x + (ox - r) * s, y + (oy - r) * s, x + (ox + r) * s, y + (oy + r) * s), fill=fill, outline=ink, width=w)
    d.ellipse((x - 4.3 * s, y - 2 * s, x + 4.3 * s, y + 4.5 * s), fill=fill)   # hide inner outlines

def hill(x, y, s, inside):
    ink = fadecol(HILL_INK, inside); w = max(1, round(1.2 * SS))
    d.arc((x - 9 * s, y - 5 * s, x + 9 * s, y + 7 * s), 190, 350, fill=ink, width=w)
    for k in range(3):
        hx = x + (2 + 2.2 * k) * s
        d.line([(hx, y - (2.5 - k) * s), (hx - 1.8 * s, y + (1.5 - 0.3 * k) * s)], fill=ink, width=max(1, w - 1))

def peak(x, y, s, inside, rng):
    ink, fill, shade = fadecol(MTN_INK, inside), fadecol(MTN_FILL, inside), fadecol(MTN_SHADE, inside)
    w = max(1, round(1.2 * SS)); h = (11 + rng.uniform(-1.5, 2)) * s; b = (9 + rng.uniform(-1, 1.5)) * s
    top = (x + rng.uniform(-1, 1) * s, y - h)
    L, R = (x - b, y + 3 * s), (x + b, y + 3 * s)
    d.polygon([top, L, R], fill=fill)
    d.polygon([top, (x + 0.6 * s, y + 3 * s), R], fill=shade)
    d.line([L, top, R], fill=ink, width=w)
    d.line([top, (x + 1.4 * s, y - h * 0.45), (x + 0.4 * s, y + 3 * s)], fill=ink, width=max(1, w - 1))

def tuft(x, y, s, inside):
    ink = fadecol(TUFT_INK, inside); w = max(1, round(0.9 * SS))
    for a in (-35, -15, 0, 15, 35):
        r = math.radians(a - 90); L = (4.5 if a == 0 else 3.6) * s
        d.line([(x, y), (x + L * math.cos(r), y + L * math.sin(r))], fill=ink, width=w)
    d.line([(x - 4 * s, y), (x + 4 * s, y)], fill=ink, width=w)

def marsh(x, y, s, inside):
    ink = fadecol(TUFT_INK, inside); w = max(1, round(0.9 * SS))
    for dy, dx, L in ((0, 0, 7), (3.2, -2, 5), (6.4, 1.5, 6)):
        d.line([(x + (dx - L / 2) * s, y + dy * s), (x + (dx + L / 2) * s, y + dy * s)], fill=ink, width=w)
    tuft(x + 0.5 * s, y - 0.5 * s, s * 0.8, inside)

settle_hex = set()
for st in spec['settlements']:
    i, j = hex_index(np.array([st['at'][0]]), np.array([st['at'][1]])); settle_hex.add((int(i[0]), int(j[0])))

s = SS * spec['scale'] * 1.0                             # symbol unit: about one panel pixel
for (i, j), t in sorted(T.items(), key=lambda kv: centre(*kv[0])[1]):
    x0, y0 = centre(i, j)
    if not (cx0 + 10 < x0 < cx1 - 10 and cy0 + 10 < y0 < cy1 - 10): continue
    if (i, j) in settle_hex: continue
    cxp, cyp = P(x0, y0)
    lx, ly = int(cxp - PAD), int(cyp - BAND)
    if not (0 <= lx < MW and 0 <= ly < MH) or not land[ly, lx]: continue
    ins = (i, j) in INSIDE
    rng = np.random.default_rng(abs(i * 7919 + j * 104729))
    jit = lambda: rng.uniform(-2.5, 2.5) * s
    if t == 'F':
        spots = [(-11, -9), (8, -10), (-2, -2), (-13, 7), (10, 6), (-1, 13)]
        for ox, oy in spots: tree(cxp + ox * s + jit(), cyp + oy * s + jit(), s * 0.95, ins)
    elif t == 'f':
        for ox, oy in ((-8, -4), (9, 6)): tree(cxp + ox * s + jit(), cyp + oy * s + jit(), s * 0.95, ins)
    elif t == 'h':
        for ox, oy in ((-9, -5), (8, -1), (-3, 10)): hill(cxp + ox * s + jit(), cyp + oy * s + jit(), s, ins)
    elif t == 'M':
        for ox, oy, sc in ((-8, 2, 1.0), (7, -3, 1.15), (2, 13, 0.8)): peak(cxp + ox * s + jit(), cyp + oy * s + jit(), s * sc, ins, rng)
    elif t == 'm':
        for ox, oy in ((-9, -4), (8, -6), (0, 9)): tuft(cxp + ox * s + jit(), cyp + oy * s + jit(), s, ins)
    elif t == 's':
        for ox, oy in ((-8, -6), (7, 2)): marsh(cxp + ox * s + jit(), cyp + oy * s + jit(), s, ins)

# ---- the national border: hex edges between inside and outside ----------------------------------
def edge_pts(a, b):
    c = centre(*a); v = (b[0] - a[0]) * A + (b[1] - a[1]) * B
    q = next(t for t in range(6) if np.allclose(nb_vec[t], v))
    return c + (nb_vec[q] + nb_vec[q - 1]) / 3, c + (nb_vec[q] + nb_vec[(q + 1) % 6]) / 3
def is_land(xp, yp):
    lx, ly = int((xp - cx0) * K), int((yp - cy0) * K)
    return 0 <= lx < MW and 0 <= ly < MH and land[ly, lx]
bw = round(2.4 * SS); bcol = tuple(C['border'])
for a in INSIDE:
    for da, db in NB:
        b = (a[0] + da, a[1] + db)
        if b in INSIDE or b not in T: continue
        p1, p2 = edge_pts(a, b)
        mid = (p1 + p2) / 2
        if not (cx0 < mid[0] < cx1 and cy0 < mid[1] < cy1): continue
        q1, q2 = P(*p1), P(*p2)
        if is_land(*centre(*a)) or is_land(*centre(*b)) or is_land(*mid):
            d.line([q1, q2], fill=bcol + (70,), width=bw * 3)
            d.line([q1, q2], fill=bcol, width=bw)
        else:                                            # at sea: dashed
            for t0 in (0.0, 0.5):
                u1 = (q1[0] + (q2[0] - q1[0]) * t0, q1[1] + (q2[1] - q1[1]) * t0)
                u2 = (q1[0] + (q2[0] - q1[0]) * (t0 + 0.3), q1[1] + (q2[1] - q1[1]) * (t0 + 0.3))
                d.line([u1, u2], fill=bcol + (170,), width=max(1, bw - SS))

# ---- roads --------------------------------------------------------------------------------------
def catmull(pts, n=12):
    pts = [pts[0]] + list(pts) + [pts[-1]]; out = []
    for k in range(1, len(pts) - 2):
        p0, p1, p2, p3 = (np.array(pts[q], float) for q in (k - 1, k, k + 1, k + 2))
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(np.array(pts[-2], float)); return out
rw = round(2.6 * SS); rcol = tuple(C['road'])
for r in spec['roads']:
    pts = [P(*p) for p in catmull(r['pts'])]
    d.line(pts, fill=PAPER + (200,), width=rw + 2 * SS, joint='curve')
    d.line(pts, fill=rcol, width=rw, joint='curve')

# ---- settlements --------------------------------------------------------------------------------
DPI = (CW / SS) / spec.get('print_width_in', 10.0)
def font(kind, size): return ImageFont.truetype(FONTS[kind], round(size * DPI / 72 * SS))
def text(xy, s_, f, fill, anchor='la', halo=True, angle=0):
    if angle:
        w = int(f.getlength(s_)) + 20 * SS; h = int(f.size * 1.6)
        lay = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
        if halo: ld.text((w / 2, h / 2), s_, font=f, fill=PAPER + (230,), anchor='mm', stroke_width=round(1.6 * SS), stroke_fill=PAPER + (230,))
        ld.text((w / 2, h / 2), s_, font=f, fill=fill, anchor='mm')
        lay = lay.rotate(angle, resample=Image.BICUBIC, expand=True)
        img.paste(lay, (int(xy[0] - lay.width / 2), int(xy[1] - lay.height / 2)), lay); return
    if halo: d.text(xy, s_, font=f, fill=PAPER + (235,), anchor=anchor, stroke_width=round(1.8 * SS), stroke_fill=PAPER + (235,))
    d.text(xy, s_, font=f, fill=fill, anchor=anchor)

# ---- hex numbers (a referee's map): CCRR, columns left to right, rows top to bottom ---------------
# Columns are j; the row is i + j//2 counted from the first column, so odd columns sit half a hex lower.
if spec.get('hex_ids'):
    vis = [(i, j) for (i, j) in CEN if cx0 + 4 < centre(i, j)[0] < cx1 - 4 and cy0 + 4 < centre(i, j)[1] < cy1 - 4]
    j0 = min(j for _, j in vis); r0 = min(i + (j - j0) // 2 for i, j in vis)
    HEXID = {(i, j): f'{j - j0 + 1:02d}{i + (j - j0) // 2 - r0 + 1:02d}' for i, j in vis}
    fid = font('serif', spec.get('hex_id_size', 4.2)); hh = float(np.hypot(*A)) / 2
    for (i, j), n in HEXID.items():
        c = centre(i, j); x, y = P(c[0], c[1] - hh * 0.80)
        d.text((x, y), n, font=fid, fill=INK + (120,), anchor='mt')
    json.dump({n: [float(v) for v in centre(*k)] for k, n in HEXID.items()}, open(out_path.rsplit('.', 1)[0] + '_hexes.json', 'w'))

ink = INK; red = tuple(C['border'])
def mark(x, y, k):
    u = SS * spec['scale']
    if k == 'capital':
        d.ellipse((x - 9 * u, y - 9 * u, x + 9 * u, y + 9 * u), fill=PAPER, outline=red, width=round(1.6 * u))
        d.ellipse((x - 4 * u, y - 4 * u, x + 4 * u, y + 4 * u), fill=red)
    elif k == 'city':
        d.ellipse((x - 7 * u, y - 7 * u, x + 7 * u, y + 7 * u), fill=PAPER, outline=ink, width=round(1.4 * u))
        d.ellipse((x - 3.5 * u, y - 3.5 * u, x + 3.5 * u, y + 3.5 * u), fill=ink)
    elif k == 'town':
        d.ellipse((x - 5.5 * u, y - 5.5 * u, x + 5.5 * u, y + 5.5 * u), fill=ink)
        d.ellipse((x - 2.3 * u, y - 2.3 * u, x + 2.3 * u, y + 2.3 * u), fill=PAPER)
    elif k == 'village':
        d.ellipse((x - 3.8 * u, y - 3.8 * u, x + 3.8 * u, y + 3.8 * u), fill=ink)
    elif k in ('keep', 'ruin'):
        w_, h_ = 5 * u, 9 * u
        d.rectangle((x - w_, y - h_ / 2, x + w_, y + h_ / 2), fill=PAPER if k == 'ruin' else ink, outline=ink, width=round(1.2 * u))
        for m in (-1, 0, 1):
            d.rectangle((x + m * w_ * 0.7 - 1.3 * u, y - h_ / 2 - 2.6 * u, x + m * w_ * 0.7 + 1.3 * u, y - h_ / 2), fill=PAPER if (k == 'ruin' and m == 1) else ink)
        if k == 'ruin':
            d.line([(x - w_, y - h_ / 2), (x + w_, y + h_ / 2)], fill=ink, width=round(1.0 * u))
FSIZE = {'capital': ('serif_bold', 9), 'city': ('serif_bold', 8), 'town': ('serif', 7.5), 'village': ('serif', 6.8), 'keep': ('serif', 6.8), 'ruin': ('serif_italic', 6.8)}
for st in spec['settlements']:
    x, y = P(*st['at']); k = st['kind']; u = SS * spec['scale']
    mark(x, y, k); f = font(*FSIZE[k])
    side = st.get('side', 'right'); g = 11 * u
    xy, anc = {'right': ((x + g, y), 'lm'), 'left': ((x - g, y), 'rm'),
               'above': ((x, y - g), 'md'), 'below': ((x, y + g), 'ma')}[side]
    text(xy, st['name'], f, ink if k != 'capital' else red, anchor=anc)

# ---- labels -------------------------------------------------------------------------------------
STY = {'uncial': ('uncial', red), 'nation': ('serif_bold', (110, 90, 70)), 'region': ('serif_italic', red),
       'feature': ('serif_italic', (92, 70, 50)), 'water': ('serif_italic', (60, 96, 120)), 'river': ('serif_italic', (50, 90, 118))}
for lb in spec['labels']:
    kind, col = STY[lb['style']]; f = font(kind, lb['size'])
    x, y = P(*lb['at']); lines = lb['text']; lh = f.size * 1.05
    for n, ln in enumerate(lines):
        yy_ = y + (n - (len(lines) - 1) / 2) * lh
        s_ = ln.upper() if lb['style'] == 'nation' else ln
        text((x, yy_), s_, f, col, anchor='mm', angle=lb.get('angle', 0))

# ---- legend -----------------------------------------------------------------------------------
lg = spec.get('legend')
if lg:
    x0_, y0_ = P(*lg['at']); u = SS * spec['scale']; fl = font('serif', 6.8); fh = font('serif_bold', 7.5)
    row = fl.size * 1.5; col_w = max(fl.getlength(n) for n in ('Heavy forest', 'Mountains', 'Capital')) + 40 * u
    items_l = [('capital', 'Capital'), ('city', 'City'), ('town', 'Town'), ('village', 'Village'), ('keep', 'Keep'), ('ruin', 'Ruin'), ('road', 'Road'), ('border', 'Border')]
    items_r = [('c', 'Clear'), ('f', 'Light forest'), ('F', 'Heavy forest'), ('h', 'Hills'), ('M', 'Mountains'), ('m', 'Moor'), ('s', 'Swamp')]
    W_, H_ = 2 * col_w + 24 * u, (len(items_l) + (3.0 if lg.get('scale') else 1.4)) * row
    d.rectangle((x0_, y0_, x0_ + W_, y0_ + H_), fill=PAPER + (240,), outline=red, width=round(1.0 * u))
    text((x0_ + W_ / 2, y0_ + 0.75 * row), 'Key', fh, red, anchor='mm', halo=False)
    for n, (k_, name) in enumerate(items_l):
        x, y = x0_ + 14 * u, y0_ + (n + 1.7) * row
        if k_ == 'road': d.line([(x - 8 * u, y), (x + 8 * u, y)], fill=rcol, width=rw)
        elif k_ == 'border': d.line([(x - 8 * u, y), (x + 8 * u, y)], fill=bcol, width=bw)
        else: mark(x, y, k_)
        text((x + 14 * u, y), name, fl, ink, anchor='lm', halo=False)
    for n, (t_, name) in enumerate(items_r):
        x, y = x0_ + col_w + 26 * u, y0_ + (n + 1.7) * row
        d.rectangle((x - 9 * u, y - 6 * u, x + 9 * u, y + 6 * u), fill=tuple(C['terrain'][t_]), outline=INK + (90,), width=SS)
        {'f': lambda: tree(x, y - 1 * u, s * 0.7, True), 'F': lambda: (tree(x - 4 * u, y - 2 * u, s * 0.6, True), tree(x + 4 * u, y, s * 0.6, True)),
         'h': lambda: hill(x, y + 1 * u, s * 0.8, True), 'M': lambda: peak(x, y + 2 * u, s * 0.6, True, np.random.default_rng(1)),
         'm': lambda: tuft(x, y + 2 * u, s * 0.9, True), 's': lambda: marsh(x, y - 2 * u, s * 0.8, True), 'c': lambda: None}[t_]()
        text((x + 14 * u, y), name, fl, ink, anchor='lm', halo=False)

# ---- keyed sites (a referee's map): red numbered discs -------------------------------------------
for ks in spec.get('keyed', []):
    x, y = P(*ks['at']); u = SS * spec['scale']; r_ = 14 * u
    d.ellipse((x - r_, y - r_, x + r_, y + r_), fill=red, outline=PAPER, width=round(1.2 * u))
    text((x, y + 0.3 * u), str(ks['n']), font('serif_bold', 6.5), PAPER, anchor='mm', halo=False)

# ---- compass and scale bar ------------------------------------------------------------------------
cp = spec['compass']; x, y = P(*cp['at']); r = cp['r'] * K
d.polygon([(x, y - r), (x + r * 0.18, y), (x, y + r * 0.35), (x - r * 0.18, y)], fill=ink)
d.polygon([(x, y - r), (x + r * 0.18, y), (x, y)], fill=red)
d.ellipse((x - r * 0.5, y - r * 0.5, x + r * 0.5, y + r * 0.5), outline=ink, width=round(1.2 * SS))
text((x, y - r - 4 * SS), 'N', font('uncial', 8), ink, anchor='md', halo=False)
sb = spec['scalebar']; x, y = P(*sb['at'])
if spec.get('legend', {}).get('scale'):
    lgx, lgy = P(*spec['legend']['at']); u_ = SS * spec['scale']; fl_ = font('serif', 6.8)
    x, y = lgx + 14 * u_, lgy + (8 + 1.5) * fl_.size * 1.5; hx = float(np.hypot(*B)) * 2 / math.sqrt(3) * 1.5 * K / 1.5
hexw = float(abs(B[0])) * K                              # column spacing = 8 miles
for n in range(sb['hexes']):
    d.rectangle((x + n * hexw, y, x + (n + 1) * hexw, y + 5 * SS), fill=ink if n % 2 == 0 else PAPER, outline=ink, width=SS)
fs = font('serif', 6.5)
for n in range(0, sb['hexes'] + 1, 2):
    text((x + n * hexw, y + 8 * SS), f'{n * 8}', fs, ink, anchor='ma', halo=False)
text((x + sb['hexes'] * hexw + 16 * SS, y + 8 * SS), 'miles', fs, ink, anchor='la', halo=False)

# ---- frame, title band --------------------------------------------------------------------------
d.rectangle((PAD - 2 * SS, BAND - 2 * SS, PAD + MW + 2 * SS, BAND + MH + 2 * SS), outline=red, width=round(1.4 * SS))
d.rectangle((PAD - 6 * SS, BAND - 6 * SS, PAD + MW + 6 * SS, BAND + MH + 6 * SS), outline=red, width=SS)
text((CW / 2, BAND * 0.40), spec['title'], font('uncial', 15), red, anchor='mm', halo=False)
text((PAD + MW, BAND + MH + 7 * SS), spec['note'], font('serif_italic', 7), ink, anchor='ra', halo=False)

img = img.resize((CW // SS, CH // SS), Image.LANCZOS)
img.save(out_path)
print('wrote', out_path, img.size)
