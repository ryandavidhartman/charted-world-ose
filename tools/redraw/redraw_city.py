#!/usr/bin/env python3
"""Draw a city plan in this project's style from extract_city.py's layout and a spec.

    python3 redraw_city.py <work dir> <spec.json> <out.png>

Districts become muted tints with procedurally drawn house-lots (our own pattern, not the
source's blocks); streets and open ground stay pale; walls, the castle, forts and towers are
redrawn from the spec's polylines; numbered places are keyed in a box. Coordinates in the spec
are in the work dir's pixels (extract_city.py's work scale), x then y.
"""
import json, math, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from scipy.spatial import cKDTree

work, spec = sys.argv[1], json.load(open(sys.argv[2])); out = sys.argv[3]
meta = json.load(open(f'{work}/classes.json')); names = meta['names']
cls_full = np.asarray(Image.open(f'{work}/classes.png'))
x0, y0, x1, y1 = spec['crop']
ext = spec.get('extend_bottom', 0)                     # land beyond the source plan's edge
cls_full = cls_full[y0:min(y1, cls_full.shape[0]), x0:x1].copy()
if y1 > y0 + cls_full.shape[0]:
    pad = np.full((y1 - y0 - cls_full.shape[0], cls_full.shape[1]), names.index(spec['country_classes'][0]), np.uint8)
    last = cls_full[-1]; w_last = last == names.index('water')
    pad[:, w_last] = names.index('water')                  # the river runs on
    cls_full = np.vstack([cls_full, pad])
for poly in spec.get('water_add', []):
    wa = np.zeros(cls_full.shape, np.uint8); cv2.fillPoly(wa, [np.array(poly, np.int32) - [x0, y0]], 1)
    cls_full[wa > 0] = names.index('water')

# ---- clean up the class map: specks in the water, broken street bits, speckled woods -------------
def absorb(cls, mask):
    """Hand the pixels in mask to the nearest pixel outside it."""
    _, (iy, ix) = nd.distance_transform_edt(mask, return_indices=True)
    return cls[iy, ix]
iw = names.index('water'); ist = names.index('street')
cl = spec.get('cleanup', {})
for _ in range(2):
    wat = cls_full == iw
    lab, n = nd.label(~wat); sz = nd.sum(~wat, lab, range(1, n + 1))
    small = np.isin(lab, 1 + np.nonzero(sz < cl.get('island_min', 900))[0])
    cls_full[small] = iw                                   # ships, piers and lettering at sea
    lab, n = nd.label(wat); sz = nd.sum(wat, lab, range(1, n + 1))
    puddle = np.isin(lab, 1 + np.nonzero(sz < cl.get('pond_min', 300))[0])
    cls_full = absorb(cls_full, puddle)
st = cls_full == ist
lab, n = nd.label(st); sz = nd.sum(st, lab, range(1, n + 1))
cls_full = absorb(cls_full, np.isin(lab, 1 + np.nonzero(sz < cl.get('street_min', 700))[0]))
for k_ in spec['district_classes']:
    m_ = cls_full == names.index(k_)
    lab, n = nd.label(m_); sz = nd.sum(m_, lab, range(1, n + 1))
    cls_full = absorb(cls_full, np.isin(lab, 1 + np.nonzero(sz < cl.get('district_min', 350))[0]))
for _ in range(2):                                         # any other small patch
    small = np.zeros(cls_full.shape, bool)
    for c_ in np.unique(cls_full):
        if c_ == iw: continue
        m_ = cls_full == c_
        lab, n = nd.label(m_); sz = nd.sum(m_, lab, range(1, n + 1))
        small |= np.isin(lab, 1 + np.nonzero(sz < cl.get('patch_min', 600))[0])
    cls_full = absorb(cls_full, small)
cc = [names.index(n_) for n_ in spec['country_classes']]
ctry = np.isin(cls_full, cc)
wood = cv2.GaussianBlur((cls_full == names.index(spec['woods_classes'][0])).astype(np.float32), (0, 0), cl.get('woods_blur', 6)) > 0.45
cls_full[ctry & wood] = names.index(spec['woods_classes'][0])
cls_full[ctry & ~wood] = cc[0]
S = spec['out_scale'] * spec['supersample']; SS = spec['supersample']
W, H = round((x1 - x0) * S), round((y1 - y0) * S)
cls = np.zeros((H, W), np.uint8); best = np.full((H, W), -1.0, np.float32)
for c_ in np.unique(cls_full):
    v = cv2.resize((cls_full == c_).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)
    v = cv2.GaussianBlur(v, (0, 0), S * 0.9)
    sel = v > best; cls[sel] = c_; best[sel] = v[sel]
C = spec['colors']; PAPER = tuple(C['paper']); INK = tuple(C['ink']); RED = tuple(C['red'])
DPI = (W / SS) / spec['print_width_in']
def P(x, y): return ((x - x0) * S, (y - y0) * S)
def font(kind, pt): return ImageFont.truetype(spec['fonts'][kind], max(6, round(pt * DPI / 72 * SS)))
def u(v): return v * S   # spec lengths are in work pixels
def m_of(*ns): return np.isin(cls, [names.index(n) for n in ns])

# ---- base: country, woods, water, streets, district tints ---------------------------------------
img = np.zeros((H, W, 3), np.uint8); img[:] = PAPER
country = m_of(*spec['country_classes']); woods = m_of(*spec['woods_classes'])
water = m_of('water'); street = m_of('street')
img[country] = C['country']; img[woods] = C['woods']; img[water] = C['water']; img[street] = C['street']
for k in spec['district_classes']:
    img[m_of(k)] = C['districts'][k]

# shore ripples
wm = water.astype(np.uint8)
for i, dd in enumerate((5, 11, 18)):
    e = cv2.erode(wm, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * round(u(dd / 4)) + 1,) * 2))
    edge = cv2.morphologyEx(e, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0
    img[edge & water] = (np.array(C['water']) * (0.86 + 0.04 * i)).astype(np.uint8)
coast = cv2.morphologyEx(wm, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0
img[coast] = (110, 140, 150)

# house-lots: Voronoi cells inside each district, drawn as faint ink lines; district edges firmer
rng = np.random.default_rng(7)
lots = np.zeros((H, W), bool)
yy, xx = np.mgrid[0:H, 0:W]
zones = []
for z in spec.get('lot_zones', []):
    zm = np.zeros((H, W), np.uint8); cv2.fillPoly(zm, [np.array([P(*p) for p in z['poly']], np.int32)], 1)
    zones.append((zm > 0, z['size']))
zone_any = np.zeros((H, W), bool)
for zm, _ in zones: zone_any |= zm
passes = [(k, m_of(k) & ~zone_any, spec['lot_size'][k]) for k in spec['district_classes']]
passes += [(None, zm & m_of(*spec['district_classes']), sz_) for zm, sz_ in zones]
for k, m, size in passes:
    if not m.any(): continue
    step = u(size)
    gx, gy = np.meshgrid(np.arange(0, W, step), np.arange(0, H, step))
    pts = np.c_[gx.ravel() + rng.uniform(-0.38, 0.38, gx.size) * step, gy.ravel() + rng.uniform(-0.38, 0.38, gy.size) * step]
    ys, xs = np.nonzero(m)
    _, idx = cKDTree(pts).query(np.c_[xs, ys])
    lab = np.full((H, W), -1, np.int64); lab[ys, xs] = idx
    e = np.zeros((H, W), bool)
    e[:, 1:] |= (lab[:, 1:] != lab[:, :-1]); e[1:, :] |= (lab[1:, :] != lab[:-1, :])
    lots |= e & m
dist_any = m_of(*spec['district_classes']).astype(np.uint8)
dedge = cv2.morphologyEx(dist_any, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0
lots = cv2.dilate(lots.astype(np.uint8), np.ones((2, 2), np.uint8)) > 0
img[lots & (dist_any > 0)] = (np.array(img[lots & (dist_any > 0)], np.float32) * 0.72 + np.array(INK) * 0.28).astype(np.uint8)
dedge = cv2.dilate(dedge.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
img[dedge] = (np.array(img[dedge], np.float32) * 0.35 + np.array(INK) * 0.65).astype(np.uint8)

im = Image.fromarray(img).convert('RGBA')
d = ImageDraw.Draw(im, 'RGBA')

# trees in the woods
for _ in range(int(woods.sum() / (u(9) ** 2))):
    y, x = rng.integers(0, H), rng.integers(0, W)
    if not woods[y, x]: continue
    r = u(rng.uniform(3.2, 4.6))
    d.ellipse((x - r, y - r, x + r, y + r), fill=tuple(C['tree']) + (150,), outline=INK + (120,), width=max(1, SS))

# ---- fields: hatched plots, and lines across water (weirs, dams) ------------------------------------
for f in spec.get('fields', []):
    Q = [P(*p) for p in f['poly']]
    d.polygon(Q, fill=(226, 230, 196, 255), outline=(150, 140, 100, 200))
    xs_ = [q[0] for q in Q]; ys_ = [q[1] for q in Q]; ang = math.radians(f.get('angle', 0))
    mask_ = Image.new('L', (W, H), 0); ImageDraw.Draw(mask_).polygon(Q, fill=255)
    hatch = Image.new('RGBA', (W, H), (0, 0, 0, 0)); hd = ImageDraw.Draw(hatch)
    cx_, cy_ = sum(xs_) / len(xs_), sum(ys_) / len(ys_); R_ = max(max(xs_) - min(xs_), max(ys_) - min(ys_))
    k_ = -R_
    while k_ < R_:
        dx, dy = math.cos(ang), math.sin(ang); nx, ny = -dy, dx
        hd.line([(cx_ + nx * k_ - dx * R_, cy_ + ny * k_ - dy * R_), (cx_ + nx * k_ + dx * R_, cy_ + ny * k_ + dy * R_)], fill=(150, 140, 100, 140), width=max(1, SS))
        k_ += u(4)
    im.alpha_composite(Image.composite(hatch, Image.new('RGBA', (W, H), (0, 0, 0, 0)), mask_))
for ln in spec.get('water_lines', []):
    d.line([P(*p) for p in ln], fill=tuple(C['wall']), width=round(u(2.2)))

# ---- main streets (traced in the spec) ----------------------------------------------------------
for st_ in spec.get('streets', []):
    Q = [P(*p) for p in st_['pts']]; w_ = u(st_.get('width', 6))
    d.line(Q, fill=INK + (150,), width=round(w_ + u(1.6)), joint='curve')
    for q in Q[1:-1]:
        r = (w_ + u(1.6)) / 2; d.ellipse((q[0] - r, q[1] - r, q[0] + r, q[1] + r), fill=INK + (150,))
    d.line(Q, fill=tuple(C['street']) + (255,), width=round(w_), joint='curve')
    for q in Q[1:-1]:
        r = w_ / 2; d.ellipse((q[0] - r, q[1] - r, q[0] + r, q[1] + r), fill=tuple(C['street']) + (255,))

# ---- walls ---------------------------------------------------------------------------------------
WALL = tuple(C['wall'])
def polyline(pts, width, towers_every, tower_r):
    Q = [P(*p) for p in pts]
    d.line(Q, fill=PAPER + (255,), width=round(u(width + 3)), joint='curve')
    d.line(Q, fill=WALL + (255,), width=round(u(width)), joint='curve')
    acc = 0.0; nxt = 0.0
    for (ax, ay), (bx, by) in zip(Q, Q[1:]):
        L = math.hypot(bx - ax, by - ay)
        while nxt <= acc + L:
            t = (nxt - acc) / L if L else 0
            cx, cy = ax + t * (bx - ax), ay + t * (by - ay); r = u(tower_r)
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=WALL, outline=PAPER, width=max(1, SS))
            nxt += u(towers_every)
        acc += L
    cx, cy = Q[-1]; r = u(tower_r)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=WALL, outline=PAPER, width=max(1, SS))

# the old wall: the outline of the inner city (everything not country or water around the centre)
inner = (~country & ~water).astype(np.uint8)
inner = cv2.morphologyEx(inner, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (round(u(spec.get('old_wall', {}).get('open', 31))),) * 2))
lab, n = nd.label(inner)
c0 = 1 + int(np.argmax(nd.sum(inner, lab, range(1, n + 1)))) if n else 0
if not spec.get('old_wall'):
    pass
elif 'pts' in spec['old_wall']:
    ow = spec['old_wall']; polyline(ow['pts'], ow['width'], ow['towers'], ow['width'] * 0.95)
elif c0:
    blob = (lab == c0).astype(np.uint8)
    blob = cv2.morphologyEx(blob, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (round(u(25)),) * 2))
    cs, _ = cv2.findContours(blob, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cnt = max(cs, key=cv2.contourArea)[:, 0, :].astype(float)
    k = max(3, round(u(12)))   # smooth
    sm = np.c_[np.convolve(np.r_[cnt[-k:, 0], cnt[:, 0], cnt[:k, 0]], np.ones(2 * k + 1) / (2 * k + 1), 'valid'),
               np.convolve(np.r_[cnt[-k:, 1], cnt[:, 1], cnt[:k, 1]], np.ones(2 * k + 1) / (2 * k + 1), 'valid')]
    sm = sm[::max(1, round(u(3)))]
    # keep the landward side only: drop points on or next to the water
    wd = nd.distance_transform_edt(~water)
    keep = wd[sm[:, 1].astype(int).clip(0, H - 1), sm[:, 0].astype(int).clip(0, W - 1)] > u(14)
    runs, cur = [], []
    for p_, kp in zip(sm, keep):
        if kp: cur.append(tuple(p_))
        elif cur: runs.append(cur); cur = []
    if cur: runs.append(cur)
    if len(runs) > 1 and keep[0] and keep[-1]: runs[0] = runs[-1] + runs[0]; runs.pop()
    ow = spec['old_wall']
    for r_ in runs:
        if len(r_) < 4: continue
        pts = [((x / S) + x0, (y / S) + y0) for x, y in r_]
        polyline(pts, ow['width'], ow['towers'], ow['width'] * 0.95)
for w_ in spec['walls']:
    polyline(w_['pts'], 5.0, w_['towers'], 5.2)
if spec.get('gate'):
    (gx0, gy0), (gx1, gy1) = [P(*p) for p in spec['gate']]
    d.line([(gx0, gy0), (gx1, gy1)], fill=WALL, width=round(u(3)))
    for gx in (gx0, gx1):
        r = u(6.5); d.ellipse((gx - r, gy0 - r, gx + r, gy0 + r), fill=WALL, outline=PAPER, width=max(1, SS))
for pl in spec.get('palisades', []):                   # wooden stockades: a dashed line of posts
    Q = [P(*p) for p in pl['pts']]
    for (ax, ay), (bx, by) in zip(Q, Q[1:]):
        L = math.hypot(bx - ax, by - ay); n_ = max(1, int(L / u(7)))
        for i in range(n_):
            t0, t1 = i / n_, (i + 0.6) / n_
            d.line([(ax + t0 * (bx - ax), ay + t0 * (by - ay)), (ax + t1 * (bx - ax), ay + t1 * (by - ay))], fill=(110, 80, 50), width=round(u(2.6)))

# ---- castle, towers, fort -------------------------------------------------------------------------
cs_ = spec['castle']
d.polygon([P(*p) for p in cs_['poly']], fill=(214, 200, 176, 255), outline=WALL, width=round(u(4)))
for p in cs_['poly']:
    x, y = P(*p); r = u(6); d.ellipse((x - r, y - r, x + r, y + r), fill=WALL, outline=PAPER, width=max(1, SS))
d.polygon([P(*p) for p in cs_['keep']], fill=(150, 128, 104, 255), outline=WALL, width=round(u(2)))
kx = sum(P(*p)[0] for p in cs_['keep']) / 4; ky = sum(P(*p)[1] for p in cs_['keep']) / 4
r = u(9); d.ellipse((kx - r, ky - r, kx + r, ky + r), fill=WALL)
for t in spec.get('tower_icons', []):
    x, y = P(*t['at']); r = u(t['r'])
    d.ellipse((x - r, y - r, x + r, y + r), fill=WALL, outline=PAPER, width=max(1, SS))
    d.ellipse((x - r * 0.4, y - r * 0.4, x + r * 0.4, y + r * 0.4), fill=(230, 150, 60))
f_ = spec.get('fort')
if f_:
  x, y = P(*f_['at']); R = u(f_['r'])
  star = [(x + (R if i % 2 == 0 else R * 0.62) * math.cos(math.pi * i / 5 - math.pi / 2),
         y + (R if i % 2 == 0 else R * 0.62) * math.sin(math.pi * i / 5 - math.pi / 2)) for i in range(10)]
  d.polygon(star, fill=(214, 200, 176, 255), outline=WALL, width=round(u(3)))
  r = R * 0.3; d.ellipse((x - r, y - r, x + r, y + r), fill=WALL)

for hx, hy in spec.get('huts', []):                      # small buildings outside the walls
    x, y = P(hx, hy); w_, h_ = u(5), u(3.6)
    d.rectangle((x - w_, y - h_, x + w_, y + h_), fill=(150, 128, 104), outline=INK, width=max(1, SS))

# ---- text -----------------------------------------------------------------------------------------
def text(xy, s, f, fill, anchor='mm', halo=True, angle=0):
    if angle:
        tw = round(d.textlength(s, font=f)) + 8 * SS; th = round(f.size * 1.6)
        t = Image.new('RGBA', (tw, th), (0, 0, 0, 0)); td = ImageDraw.Draw(t)
        if halo: td.text((tw / 2, th / 2), s, font=f, fill=PAPER + (235,), anchor='mm', stroke_width=round(1.6 * SS), stroke_fill=PAPER + (235,))
        td.text((tw / 2, th / 2), s, font=f, fill=fill, anchor='mm')
        t = t.rotate(angle, expand=True, resample=Image.BICUBIC)
        im.alpha_composite(t, (round(xy[0] - t.width / 2), round(xy[1] - t.height / 2)))
        return
    if halo: d.text(xy, s, font=f, fill=PAPER + (235,), anchor=anchor, stroke_width=round(1.6 * SS), stroke_fill=PAPER + (235,))
    d.text(xy, s, font=f, fill=fill, anchor=anchor)

def lines(at, ls, f, fill, angle=0, lead=1.05):
    x, y = P(*at); n = len(ls)
    for i, s in enumerate(ls):
        text((x, y + (i - (n - 1) / 2) * f.size * lead), s, f, fill, angle=angle)

for L in spec['district_labels']:
    f = font('serif_bold', 6.6 if L.get('small') else 8)
    for i, s in enumerate(L['text']):
        spaced = ' '.join(s) if not L.get('small') else s
        lines(L['at'], [spaced], f, (96, 70, 50), angle=L.get('angle', 0))
STY = {'place': ('serif_bold', 7.5, INK), 'minor': ('serif_italic', 6.4, (80, 62, 46)), 'water': ('serif_italic', 7, (60, 96, 120)),
       'water_big': ('serif_italic', 11, (60, 96, 120)), 'road': ('serif_italic', 6.6, (96, 62, 40)), 'wall': ('serif_italic', 6.2, WALL)}
for L in spec['labels']:
    k_, pt, col = STY[L['style']]
    lines(L['at'], L['text'], font(k_, pt), col, angle=L.get('angle', 0))
for t in spec.get('tower_icons', []):
    x, y = P(*t['at']); left = t.get('side', 'right') == 'left'
    text((x - u(14) if left else x + u(14), y), t['name'], font('serif_italic', 6.4), (80, 62, 46), anchor='rm' if left else 'lm')
if f_:
    x, y = P(*f_['at']); text((x, y + u(f_['r'] + 10)), f_['name'], font('serif_italic', 6.4), (80, 62, 46))

# numbered places and their key
fn = font('serif_bold', 6.2)
for N in spec.get('numbered', []):
    x, y = P(*N['at']); r = u(8.5 if N['n'] < 10 else 10.5)   # two digits need a wider ring
    d.ellipse((x - r, y - r, x + r, y + r), fill=PAPER + (255,), outline=RED, width=round(u(1.4)))
    d.text((x, y + u(0.5)), str(N['n']), font=fn, fill=RED, anchor='mm')
fk, fkh = font('serif', 6.6), font('serif_bold', 7.4)
if not spec.get('numbered'): spec['key_at'] = None
row = fk.size * 1.45
if spec['key_at']:
  kx, ky = P(*spec['key_at'])
  kw = max(fk.getlength(f"{N['n']}  {N['name']}") for N in spec['numbered']) + u(30)
  kh = row * (len(spec['numbered']) + 1.6)
  d.rectangle((kx, ky, kx + kw, ky + kh), fill=PAPER + (245,), outline=RED, width=round(u(1.2)))
  text((kx + kw / 2, ky + row * 0.8), 'Key', fkh, RED, halo=False)
  for i, N in enumerate(spec['numbered']):
    y = ky + row * (i + 1.9); x = kx + u(14); r = u(6.5)
    d.ellipse((x - r, y - r, x + r, y + r), outline=RED, width=round(u(1.1)), fill=PAPER)
    d.text((x, y + u(0.4)), str(N['n']), font=font('serif_bold', 5.2), fill=RED, anchor='mm')
    d.text((x + u(12), y), N['name'], font=fk, fill=INK, anchor='lm')

# title and compass
tx, ty = P(*spec['title_at'])
text((tx, ty), spec['title'], font('uncial', spec.get('title_pt', 18)), RED)
cp = spec['compass']; x, y = P(*cp['at']); R = u(cp['r'])
d.polygon([(x, y - R), (x + R * 0.22, y), (x, y + R * 0.55), (x - R * 0.22, y)], fill=INK)
d.polygon([(x, y - R), (x + R * 0.22, y), (x, y)], fill=RED)
text((x, y - R - u(10)), 'N', font('serif_bold', 9), INK)

# frame
fw = round(u(2)); d.rectangle((fw, fw, W - fw - 1, H - fw - 1), outline=RED, width=fw)
d.rectangle((fw * 3, fw * 3, W - fw * 3 - 1, H - fw * 3 - 1), outline=RED + (150,), width=max(1, SS))

im = im.convert('RGB').resize((W // SS, H // SS), Image.LANCZOS)
im.save(out); print('wrote', out, im.size)
