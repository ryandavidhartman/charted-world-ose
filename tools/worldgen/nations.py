#!/usr/bin/env python3
"""Draft nation borders for one continent. Usage: nations.py WORLD_DIR OUT_PNG

Nearest-seed regions with weights, warped by noise, restricted to land. Seeds are
equirect pixel coordinates on the 2400x1200 world map. Draft only: borders are
sketches for discussion, not canon.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, zoom

world_dir, out = sys.argv[1], sys.argv[2]
t = np.load(f"{world_dir}/terrain.npz")
land, elev, mountain = t["land"], t["elev"], t["mountain"]
temp = t["temp"]
moist = t["moist"]
base = Image.open(f"{world_dir}/world_equirect.png").convert("RGB")

REGIONS = {
    "coldwest": dict(box=(470, 40, 1100, 380), polar_y=150, nations=[
        ("Norse coast",    (200, 60, 60),   [(690, 172), (800, 168), (905, 164), (1010, 170)], 1.0),
        ("Celtic hills",   (60, 150, 200),  [(745, 262), (790, 300), (870, 318)], 1.0),
        ("Elven forest",   (80, 190, 90),   [(890, 195), (960, 215), (1040, 235)], 1.1),
        ("Dwarven mountain", (230, 170, 50), [(895, 252)], 0.8),
    ]),
    "middlesea": dict(box=(1060, 230, 1600, 580), polar_y=-1, nations=[
        ("Imperial coast",   (170, 60, 190),  [(1120, 275), (1250, 285), (1360, 300), (1480, 320), (1430, 300)], 1.0),
        ("Desert emirates",  (225, 170, 60),  [(1210, 413), (1160, 397)], 1.0),
        ("River kingdom",    (60, 160, 190),  [(1393, 447), (1443, 430), (1493, 390)], 1.0),
        ("Merchant south",   (210, 90, 70),   [(1377, 513), (1233, 530), (1277, 533)], 1.0),
    ]),
    "wideeast": dict(box=(1700, 100, 2260, 580), polar_y=-1, min_temp=0.55, no_jungle=True, nations=[
        ("Horse clans",       (200, 150, 70),  [(1867, 333), (2000, 333), (2083, 350), (1817, 383)], 1.0),
        ("Orc badlands",      (170, 60, 60),   [(1917, 400), (1967, 400), (1967, 360)], 1.0),
        ("Shadow elves (below)", (120, 70, 190), [(1993, 387)], 0.2),
        ("Sorcerous city-state", (60, 170, 200), [(2180, 417), (2200, 427), (2150, 433)], 1.0),
        ("Kesaria",           (230, 120, 40),  [(1917, 517), (1930, 480), (2020, 455)], 1.0),
    ]),
    "greensouth": dict(box=(150, 540, 950, 900), polar_y=-1, no_mtn=True, river_cost=16.0, nations=[
        ("Jungle empire",   (40, 140, 60),   [(650, 630), (725, 615), (815, 705), (765, 780)], 1.0),
        ("Plateau clans",   (220, 160, 70),  [(550, 800), (560, 750), (600, 840), (530, 830)], 1.0),
        ("Halfling hills",  (190, 90, 160),  [(680, 840), (650, 860), (700, 820)], 1.25),
        ("Western isles",   (60, 150, 210),  [(250, 640), (350, 650), (260, 700)], 1.0),
        ("Eastern isles",   (40, 200, 190),  [(900, 775), (930, 755)], 1.0),
    ]),
    "kharesh": dict(box=(1480, 790, 1780, 940), polar_y=-1, nations=[
        ("Kharesh", (110, 60, 150), [(1590, 835), (1675, 850), (1535, 880), (1620, 910)], 1.0),
    ]),
}
REGION = sys.argv[3] if len(sys.argv) > 3 else "coldwest"
_r = REGIONS[REGION]
X0, Y0, X1, Y1 = _r["box"]
SC = 3
NATIONS = _r["nations"]

import heapq
rng = np.random.default_rng(3)
H, W = land.shape
sub_land = land[Y0:Y1, X0:X1]
sub_mtn = mountain[Y0:Y1, X0:X1]
sub_elev = elev[Y0:Y1, X0:X1]
sub_rgb = np.array(base.crop((X0, Y0, X1, Y1)))
river = (np.abs(sub_rgb.astype(int) - np.array([70, 130, 185])).sum(-1) < 30)
gy, gx = np.gradient(gaussian_filter(sub_elev, 1.5))
slope = np.hypot(gx, gy)
# terrain cost: steep ground, mountains and rivers slow a nation's spread, so borders settle on them
base_cost = 1.0 + 40.0 * slope + _r.get('river_cost', 5.0) * river
base_cost = base_cost + 0.6 * gaussian_filter(rng.normal(size=base_cost.shape), 6)
base_cost = np.clip(base_cost, 0.4, None)
h, w = sub_land.shape
jungle = (temp[Y0:Y1, X0:X1] > 0.7) & (moist[Y0:Y1, X0:X1] > 0.5)
INF = 1e18
dist = np.full((h, w), INF)
label = -np.ones((h, w), int)
heap = []
for i, (name, col, seeds, wt) in enumerate(NATIONS):
    for sx, sy in seeds:
        x, y = sx - X0, sy - Y0
        if 0 <= x < w and 0 <= y < h:
            dist[y, x] = 0
            label[y, x] = i
            heapq.heappush(heap, (0.0, y, x, i))
while heap:
    dcur, y, x, i = heapq.heappop(heap)
    if dcur > dist[y, x] or label[y, x] != i:
        continue
    wt = NATIONS[i][3]
    mtn_mult = 0.3 if NATIONS[i][0].startswith("Dwarven") else 1.0
    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and sub_land[ny, nx] and (not _r.get('no_jungle') or (jungle[ny, nx] == NATIONS[i][0].startswith('Kesaria'))):
            step = base_cost[ny, nx] * (mtn_mult if sub_mtn[ny, nx] else 1.0)
            if sub_mtn[ny, nx] and mtn_mult == 1.0:
                step *= 3.0
            step = step * (1.414 if dy and dx else 1.0) / wt
            nd = dcur + step
            if nd < dist[ny, nx]:
                dist[ny, nx] = nd
                label[ny, nx] = i
                heapq.heappush(heap, (nd, ny, nx, i))
yy, xx = np.mgrid[Y0:Y1, X0:X1]
# only the Cold West continent: exclude the polar landmass (north of the strait) and the east beyond x=1100
polar = (yy < _r['polar_y'])
sub_land = sub_land & ~polar & ~(yy > _r.get('south_y', 99999))
if _r.get('no_mtn'):
    sub_land = sub_land & ~sub_mtn
if 'min_temp' in _r:
    sub_land = sub_land & (temp[Y0:Y1, X0:X1] > _r['min_temp'])

crop = base.crop((X0, Y0, X1, Y1))
arr = np.array(crop).astype(float)
for i, (name, col, seeds, wt) in enumerate(NATIONS):
    m = sub_land & (label == i)
    arr[m] = arr[m] * 0.55 + np.array(col) * 0.45
img = Image.fromarray(arr.astype(np.uint8)).resize(((X1 - X0) * SC, (Y1 - Y0) * SC), Image.LANCZOS)

# borders from the label map (upsampled nearest)
lab_up = np.kron(label, np.ones((SC, SC), int))
land_up = np.kron(sub_land, np.ones((SC, SC), bool))
edge = np.zeros_like(land_up)
edge[:, 1:] |= lab_up[:, 1:] != lab_up[:, :-1]
edge[1:, :] |= lab_up[1:, :] != lab_up[:-1, :]
edge &= land_up
a = np.array(img)
a[edge] = (30, 20, 10)
img = Image.fromarray(a)
d = ImageDraw.Draw(img)
try:
    f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
except Exception:
    f = ImageFont.load_default()
for i, (name, col, seeds, wt) in enumerate(NATIONS):
    m = (label == i) & sub_land
    if m.sum() == 0:
        continue
    ys, xs = np.nonzero(m)
    cx, cy = int(xs.mean()) * SC, int(ys.mean()) * SC
    d.text((cx, cy), name, fill=(255, 255, 255), font=f, anchor="mm", stroke_width=4, stroke_fill=(20, 20, 20))
    print(name, "~", int(m.sum() * (24900 / 360 * 360 / 2400) * (24900 / 360 * 180 / 1200) * np.cos(np.radians({'coldwest':52,'middlesea':36,'wideeast':40,'greensouth':22, 'kharesh':-20}[REGION])) / 1000), "thousand sq mi")
img.save(out)
import json
np.savez_compressed(f"{world_dir}/regions_{REGION}.npz", box=np.array([X0, Y0, X1, Y1]), label=label, sub_land=sub_land)
json.dump([[n[0], list(n[1])] for n in NATIONS], open(f"{world_dir}/regions_{REGION}.json", "w"))
