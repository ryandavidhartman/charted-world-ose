#!/usr/bin/env python3
"""Redraw a hex overview map from its geography, in the Charted World house style.

Reads the geography extracted from a scanned map (territories, land and sea, the fitted hex
lattice, rivers) and draws a new map: cream paper, a tint per nation, a faint hex grid, ink
coasts, blue-ink rivers, dark red borders on hex edges (dashed at sea), Uncial and EB Garamond
lettering, capital markers, a compass and a title band. Nothing of the source's artwork is
copied: only where things are.

    python3 redraw_hexmap.py <work dir> <spec.json> <out.png>

The work dir holds what extract_geography.py wrote: clean.png (the source with its labels
erased), terr.npy, sea.npy, lattice.json, hexes.json.
"""
import json, math, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

work, spec_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
spec = json.load(open(spec_path))
K = spec.get('scale', 4)
# font paths in the spec are relative to the repository root (two levels above this script)
ROOT = __import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__), '..', '..'))
FONTS = {k: v if v.startswith('/') else f'{ROOT}/{v}' for k, v in spec['fonts'].items()}

src = cv2.cvtColor(cv2.imread(f'{work}/clean.png'), cv2.COLOR_BGR2RGB)
H, W = src.shape[:2]
terr_px = np.load(f'{work}/terr.npy')
sea_px = np.load(f'{work}/sea.npy')
lat = json.load(open(f'{work}/lattice.json'))
A, B, O = (np.array(lat[k], float) for k in ('a', 'b', 'o'))
hexes = json.load(open(f'{work}/hexes.json'))
x0, y0, x1, y1 = spec['inner']                       # the map's area inside the source's frame

# ---- territories: name each by a seed point; anything unnamed is "other" -------------------
seed = {}
for name, t in spec['territories'].items():
    sx, sy = t['seed']
    seed[int(terr_px[sy, sx])] = name
hex_terr = {(h['i'], h['j']): seed.get(h['terr'], 'other') for h in hexes}
hex_sea = {(h['i'], h['j']): h['land'] <= 0.5 for h in hexes}

def hex_index(px, py):
    """Nearest lattice centre (i, j) for arrays of points, in source pixels."""
    M = np.linalg.inv(np.column_stack([A, B]))
    u, v = M @ np.vstack([px - O[0], py - O[1]])
    fu, fv = np.floor(u), np.floor(v)
    best_d = np.full(u.shape, np.inf); bi = np.zeros(u.shape, int); bj = np.zeros(u.shape, int)
    for di in (0, 1):
        for dj in (0, 1):
            ci, cj = fu + di, fv + dj
            cx, cy = O[0] + ci * A[0] + cj * B[0], O[1] + ci * A[1] + cj * B[1]
            d = (cx - px) ** 2 + (cy - py) ** 2
            m = d < best_d
            best_d[m], bi[m], bj[m] = d[m], ci[m], cj[m]
    return bi, bj

# ---- the canvas ----------------------------------------------------------------------------
mw, mh = (x1 - x0) * K, (y1 - y0) * K               # the map panel
pad, band = spec.get('margin', 18) * K, spec.get('title_band', 34) * K
CW, CH = mw + 2 * pad, mh + 2 * pad + band + (spec.get('key', {}).get('room', 10) * K if spec.get('key') else 0)
PAPER = tuple(spec['colors']['paper'])
canvas = np.zeros((CH, CW, 3), np.uint8); canvas[:] = PAPER
ox, oy = pad, pad + band                            # where the map panel's top-left sits

# per-pixel source coordinates of the map panel
ys, xs = np.mgrid[0:mh, 0:mw].astype(np.float32)
sx = x0 + (xs + 0.5) / K; sy = y0 + (ys + 0.5) / K

# land and sea, smoothed at the new scale
sea_f = cv2.resize(sea_px[y0:y1, x0:x1].astype(np.float32), (mw, mh), interpolation=cv2.INTER_LINEAR)
sea_f = cv2.GaussianBlur(sea_f, (0, 0), K * 0.9)
sea = sea_f > 0.5

# territory per pixel, by hex (so borders fall exactly on hex edges)
bi, bj = hex_index(sx.ravel(), sy.ravel())
names = sorted(set(hex_terr.values()) | {'other'})
code = {n: k for k, n in enumerate(names)}
lut = {}
for (i, j), n in hex_terr.items(): lut[(i, j)] = code[n]
tcode = np.array([lut.get((i, j), code['other']) for i, j in zip(bi, bj)], np.int16).reshape(mh, mw)

panel = np.zeros((mh, mw, 3), np.uint8)
for n, k in code.items():
    col = spec['territories'].get(n, {}).get('color', spec['colors']['other'])
    panel[tcode == k] = col
panel[sea] = spec['colors']['sea']

# hex grid: faint lines, a little darker than what they cross
grid = Image.new('L', (mw, mh), 0); gd = ImageDraw.Draw(grid)
N = sorted([A, B, B - A, -A, -B, A - B], key=lambda d: math.atan2(d[1], d[0]))
corners = [(N[k] + N[(k + 1) % 6]) / 3 for k in range(6)]
def to_panel(p): return ((p[0] - x0) * K, (p[1] - y0) * K)
for h in hexes:
    c = np.array([h['x'], h['y']])
    pts = [to_panel(c + q) for q in corners]
    gd.line(pts + [pts[0]], fill=255, width=max(1, K // 2))
g = np.array(grid, np.float32)[..., None] / 255 * spec.get('grid_alpha', 0.22)
panel = (panel * (1 - g) + (panel * 0.55) * g).astype(np.uint8)

# coast: ink line along the smoothed land/sea edge
img = Image.fromarray(panel)
draw = ImageDraw.Draw(img)
INK = tuple(spec['colors']['ink'])
cs, _ = cv2.findContours(sea.astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
for c in cs:
    if len(c) < 8: continue
    pts = [tuple(p[0]) for p in c]
    draw.line(pts + [pts[0]], fill=INK, width=int(K * 0.75), joint='curve')

# rivers: the traced centre lines (rivers.json, a graph of smoothed points), drawn with round joints
rcol = tuple(spec['colors']['river'])
rv = json.load(open(f'{work}/rivers.json')); rw = K * spec.get('river_width', 0.9)
rn = [to_panel(q) for q in rv['nodes']]
for a_, b_ in rv['edges']:
    draw.line([rn[a_], rn[b_]], fill=rcol, width=int(rw))
used_nodes = {n for e in rv['edges'] for n in e}
for n in used_nodes:
    q = rn[n]; r = rw / 2; draw.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=rcol)

# borders on hex edges between different territories; dashed where both hexes are sea
RED = tuple(spec['colors']['border'])
def dashed(p, q, on, off, width):
    L = math.dist(p, q); n = max(1, int(L // (on + off)))
    for k in range(n + 1):
        a0, a1 = k * (on + off) / L, min(1, (k * (on + off) + on) / L)
        if a0 >= 1: break
        draw.line([(p[0] + (q[0] - p[0]) * a0, p[1] + (q[1] - p[1]) * a0), (p[0] + (q[0] - p[0]) * a1, p[1] + (q[1] - p[1]) * a1)], fill=RED, width=width)
seen = set()
for h in hexes:
    ij = (h['i'], h['j']); c = np.array([h['x'], h['y']])
    for k, d in enumerate(N):
        nb = (ij[0] + int(round(np.linalg.solve(np.column_stack([A, B]), d)[0])), ij[1] + int(round(np.linalg.solve(np.column_stack([A, B]), d)[1])))
        if nb not in hex_terr or hex_terr[nb] == hex_terr[ij] or (nb, ij) in seen: continue
        seen.add((ij, nb))
        p = to_panel(c + corners[k - 1]); q = to_panel(c + corners[k])
        if hex_sea[ij] and hex_sea[nb]: dashed(p, q, 3 * K, 2 * K, int(K * 0.8))
        else: draw.line([p, q], fill=RED, width=int(K * 1.3))

# capitals: a ring with a dot
for cap in spec.get('capitals', []):
    cx, cy = to_panel(cap['at']); r = K * 3.2
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER, outline=RED, width=int(K * 0.9))
    draw.ellipse([cx - r * 0.42, cy - r * 0.42, cx + r * 0.42, cy + r * 0.42], fill=RED)

# towns: a small ink dot (a square for a keep); placed on land, nudged off the sea if the
# source's coarse coastline puts a coastal town just offshore
land_mask = ~sea
def on_land(px, py, inset=3 * K):
    px, py = int(px), int(py)
    if 0 <= py < mh and 0 <= px < mw and land_mask[py, px]:
        d = cv2.distanceTransform(land_mask.astype(np.uint8), cv2.DIST_L2, 5)
        if d[py, px] >= inset: return px, py
    d = cv2.distanceTransform(land_mask.astype(np.uint8), cv2.DIST_L2, 5)
    ys_, xs_ = np.nonzero(d >= inset)
    k = np.argmin((xs_ - px) ** 2 + (ys_ - py) ** 2)
    return int(xs_[k]), int(ys_[k])
TOWNS = []
for t in spec.get('towns', []):
    cx, cy = on_land(*to_panel(t['at'])); r = K * 1.9
    if t.get('kind') == 'keep':
        draw.rectangle([cx - r, cy - r, cx + r, cy + r], fill=INK, outline=PAPER, width=max(1, K // 3))
    else:
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=INK, outline=PAPER, width=max(1, K // 3))
    TOWNS.append((t, cx, cy))

# lettering
def font(key, size): return ImageFont.truetype(FONTS[key], int(size * K))
def small_caps(text, size, fill, at, spacing=0.06, anchor='mm'):
    big, sm = font('serif_bold', size), font('serif_bold', size * 0.78)
    runs = []
    for wi, word in enumerate(text.split(' ')):
        if wi: runs.append((' ', big))
        if word.islower(): runs.append((word.upper(), sm))   # little words in small capitals throughout
        else: runs += [(word[0], big), (word[1:].upper(), sm)]
    tracking = size * K * spacing
    w = sum(draw.textlength(t, font=f) + tracking * len(t) for t, f in runs) - tracking
    x = at[0] - w / 2
    for t, f in runs:
        for ch in t:
            draw.text((x, at[1]), ch, font=f, fill=fill, anchor='ls' if anchor == 'ls' else 'lm',
                      stroke_width=int(K * 0.9), stroke_fill=PAPER if spec.get('halo', True) else None)
            x += draw.textlength(ch, font=f) + tracking
for lab in spec['labels']:
    lines = lab['text']; size = lab.get('size', 9); lead = size * K * 1.15
    cx, cy = to_panel(lab['at']); top = cy - lead * (len(lines) - 1) / 2
    for li, line in enumerate(lines):
        y = top + li * lead
        if lab.get('style') == 'uncial':
            f = font('uncial', size)
            draw.text((cx, y), line, font=f, fill=RED, anchor='mm', stroke_width=int(K * 1.1), stroke_fill=PAPER)
        elif lab.get('style') == 'italic':
            f = font('serif_italic', size)
            draw.text((cx, y), line, font=f, fill=tuple(lab.get('color', INK)), anchor='mm', stroke_width=int(K * 0.8), stroke_fill=tuple(lab.get('halo', PAPER)))
        else:
            small_caps(line, size, tuple(lab.get('color', INK)), (cx, y))

# town names: small italic beside the dot
for t, cx, cy in TOWNS:
    f = font('serif_italic', t.get('size', spec.get('town_size', 6)))
    gap = K * 3.8; side = t.get('side', 'right')
    at, anchor = {'right': ((cx + gap, cy), 'lm'), 'left': ((cx - gap, cy), 'rm'),
                  'above': ((cx, cy - gap), 'mb'), 'below': ((cx, cy + gap), 'mt')}[side]
    draw.text(at, t['name'], font=f, fill=INK, anchor=anchor, stroke_width=int(K * 0.8), stroke_fill=PAPER)

# compass: a simple north star
cmp = spec.get('compass')
if cmp:
    cx, cy = to_panel(cmp['at']); r = cmp.get('r', 12) * K
    for ang, length, col in ((90, 1, RED), (270, 0.6, INK), (0, 0.6, INK), (180, 0.6, INK)):
        t = math.radians(ang); tip = (cx + math.cos(t) * r * length, cy - math.sin(t) * r * length)
        side = math.radians(ang + 90); w = r * 0.18
        draw.polygon([tip, (cx + math.cos(side) * w, cy - math.sin(side) * w), (cx - math.cos(side) * w, cy + math.sin(side) * w)], fill=col)
    draw.ellipse([cx - r * 0.12, cy - r * 0.12, cx + r * 0.12, cy + r * 0.12], fill=PAPER, outline=INK, width=K // 2)
    draw.text((cx, cy - r * 1.25), 'N', font=font('serif_bold', 8), fill=RED, anchor='mm')

arr = np.array(img)
canvas[oy:oy + mh, ox:ox + mw] = arr
out = Image.fromarray(canvas); d = ImageDraw.Draw(out)
# frame: a double rule in dark red
d.rectangle([ox - K * 2, oy - K * 2, ox + mw + K * 2, oy + mh + K * 2], outline=RED, width=int(K * 1.2))
d.rectangle([ox - K * 5, oy - K * 5, ox + mw + K * 5, oy + mh + K * 5], outline=RED, width=max(1, K // 2))
# title band and scale note
d.text((CW / 2, pad + band / 2 - K * 2), spec['title'], font=ImageFont.truetype(FONTS['uncial'], int(spec.get('title_size', 17) * K)), fill=RED, anchor='mm')
key = spec.get('key')
if key:
    # a band under the frame: the symbols, then a scale bar in hexes
    ky = oy + mh + K * 15; fi = ImageFont.truetype(FONTS['serif_italic'], int(7.5 * K)); x = ox
    def item(draw_sym, label):
        global x
        draw_sym(x + K * 6, ky); x += K * 14
        d.text((x, ky), label, font=fi, fill=INK, anchor='lm'); x += d.textlength(label, font=fi) + K * 12
    r = K * 3.2
    item(lambda cx, cy: (d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER, outline=RED, width=int(K * 0.9)),
                         d.ellipse([cx - r * .42, cy - r * .42, cx + r * .42, cy + r * .42], fill=RED)), 'Capital')
    r2 = K * 1.9
    item(lambda cx, cy: d.ellipse([cx - r2, cy - r2, cx + r2, cy + r2], fill=INK), 'Town')
    if any(t.get('kind') == 'keep' for t in spec.get('towns', [])):
        item(lambda cx, cy: d.rectangle([cx - r2, cy - r2, cx + r2, cy + r2], fill=INK), 'Keep')
    item(lambda cx, cy: d.line([(cx - K * 6, cy), (cx + K * 6, cy)], fill=RED, width=int(K * 1.3)), 'Border')
    def sea_border(cx, cy):
        for k in range(3): d.line([(cx - K * 6 + k * K * 5, cy), (cx - K * 6 + k * K * 5 + K * 3, cy)], fill=RED, width=int(K * 0.8))
    item(sea_border, 'Border at sea')
    item(lambda cx, cy: d.line([(cx - K * 6, cy + K), (cx - K * 2, cy - K), (cx + K * 2, cy + K), (cx + K * 6, cy - K)], fill=tuple(spec['colors']['river']), width=int(K * 1.1)), 'River')
    # scale bar, right-aligned: n hexes, alternate segments filled
    n, per = key.get('hexes', 4), key.get('miles_per_hex', 24)
    seg = float(np.linalg.norm(A)) * K; bw = seg * n; bx1 = ox + mw; bx0 = bx1 - bw
    for k in range(n):
        d.rectangle([bx0 + k * seg, ky - K * 1.4, bx0 + (k + 1) * seg, ky + K * 1.4], fill=INK if k % 2 == 0 else PAPER, outline=INK, width=max(1, K // 3))
    fs = ImageFont.truetype(FONTS['serif_italic'], int(6.5 * K))
    for k in range(n + 1):
        d.text((bx0 + k * seg, ky - K * 3), str(k * per), font=fs, fill=INK, anchor='mb')
    d.text((bx0 - K * 4, ky), 'Miles', font=fi, fill=INK, anchor='rm')
elif spec.get('note'):
    d.text((ox + mw, oy + mh + K * 11), spec['note'], font=ImageFont.truetype(FONTS['serif_italic'], int(7.5 * K)), fill=INK, anchor='rm')
out.save(out_path)
print('wrote', out_path, out.size)
