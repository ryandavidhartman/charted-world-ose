#!/usr/bin/env python3
"""Compose all four continents' draft nations onto the whole world map.
Usage: world_nations.py WORLD_DIR OUT_PNG   (run nations.py for each region first)
"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont

wd, out = sys.argv[1], sys.argv[2]
NAMES = {
    "Norse coast": "The Fjordlands", "Celtic hills": "Tuathmor", "Elven forest": "Sylvaine",
    "Dwarven mountain": "Deepcairn", "Imperial coast": "Aurelion", "Desert emirates": "Qasirah",
    "River kingdom": "Amaret", "Merchant south": "Saltmere Compact", "Horse clans": "Torghul Khanate",
    "Orc badlands": "The Red Holds", "Shadow elves (below)": "Umbreth", "Sorcerous city-state": "Ostrelune",
    "Jungle empire": "Xocani Empire", "Plateau clans": "Tavoruk", "Halfling hills": "Hollowdown",
    "Western isles": "Corallis", "Eastern isles": "Nacre Isles", "Kesaria": "Kesaria", "Kharesh": "Kharesh",
}
# manual label positions (equirect px) where the region centroid falls badly
MANUAL = {"Torghul Khanate": (1960, 305), "Xocani Empire": (735, 650), "Corallis": (290, 640),
          "Fjordlands": (760, 168), "The Fjordlands": (760, 168), "Amaret": (1440, 410), "Kesaria": (1922, 505), "Kharesh": (1610, 800)}
LAND_ROUTE_X = 1085   # border between Sylvaine (west) and Aurelion (east)
base = Image.open(f"{wd}/world_equirect.png").convert("RGB")
W, H = base.size
SC = 2
arr = np.array(base.resize((W * SC, H * SC), Image.LANCZOS)).astype(float)
edge_all = np.zeros((H * SC, W * SC), bool)
labels = []
for region in ("coldwest", "middlesea", "wideeast", "greensouth", "kharesh"):
    z = np.load(f"{wd}/regions_{region}.npz")
    names = json.load(open(f"{wd}/regions_{region}.json"))
    x0, y0, x1, y1 = [int(v) for v in z["box"]]
    lab, land = z["label"], z["sub_land"].copy()
    xs_world = np.arange(int(z["box"][0]), int(z["box"][2]))[None, :]
    if region == "coldwest":
        land &= xs_world < LAND_ROUTE_X
    if region == "middlesea":
        land &= xs_world >= LAND_ROUTE_X
    big_lab = np.kron(lab, np.ones((SC, SC), int))
    big_land = np.kron(land, np.ones((SC, SC), bool))
    ys, xs = slice(y0 * SC, y1 * SC), slice(x0 * SC, x1 * SC)
    for i, (name, col) in enumerate(names):
        m = big_land & (big_lab == i)
        sub = arr[ys, xs]
        sub[m] = sub[m] * 0.55 + np.array(col) * 0.45
        arr[ys, xs] = sub
        mm = (land & (lab == i))
        if mm.sum():
            yy, xx = np.nonzero(mm)
            nm = NAMES.get(name, name)
            px, py = MANUAL.get(nm, ((x0 + xx.mean()), (y0 + yy.mean())))
            labels.append((nm, px * SC, py * SC))
    e = np.zeros_like(big_land)
    e[:, 1:] |= big_lab[:, 1:] != big_lab[:, :-1]
    e[1:, :] |= big_lab[1:, :] != big_lab[:-1, :]
    e &= big_land
    edge_all[ys, xs] |= e
arr[edge_all] = (30, 20, 10)
# border at the land-route join: wherever both sides are tinted land
col = LAND_ROUTE_X * SC
zc = np.load(f"{wd}/terrain.npz")["land"]
lr = np.nonzero(np.kron(zc[:, LAND_ROUTE_X - 1] & zc[:, LAND_ROUTE_X], np.ones(SC, bool)))[0]
for yy in lr:
    if 230 * SC <= yy <= 330 * SC:
        arr[yy, col - 1:col + 1] = (30, 20, 10)
img = Image.fromarray(arr.astype(np.uint8))
d = ImageDraw.Draw(img)
f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
f_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 16)
f_big = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
f_it = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf", 26)
f_it_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf", 20)
for name, x, y in labels:
    if name.startswith("Umbreth"):
        name = "Umbreth (below)"
        fnt = f_small
    else:
        fnt = f
    d.text((x, y), name, fill=(255, 255, 255), font=fnt, anchor="mm", stroke_width=3, stroke_fill=(20, 20, 20))

def put(txt, xy, font, fill, stroke=(10, 20, 40)):
    d.text((xy[0] * SC, xy[1] * SC), txt, fill=fill, font=font, anchor="mm", stroke_width=3, stroke_fill=stroke)

GOLD = (245, 215, 140); SEA = (150, 195, 235); GREY = (225, 225, 230)
put("THE COLD WEST", (600, 345), f_big, GOLD)
put("THE MIDDLE LANDS", (1250, 610), f_big, GOLD)
put("THE WIDE EAST", (1650, 330), f_big, GOLD)
put("THE GREEN SOUTH", (700, 935), f_big, GOLD)
put("Middle Sea", (1335, 360), f_it, SEA)
put("The Greywater", (420, 450), f_it, SEA)
put("The Long Ocean", (1700, 720), f_it, SEA)
put("Ysar Strait", (1080, 148), f_it_small, SEA)
put("Sabuna", (1465, 440), f_it_small, SEA)
put("THE PALE", (1000, 48), f_big, GREY)
put("THE SOUTHERN ICE", (1500, 1128), f_big, (60, 70, 90), stroke=(240, 240, 245))
put("unexplored", (1900, 205), f_it, (230, 225, 200))
put("interior unexplored", (1922, 530), f_it_small, (230, 225, 200))
put("unexplored highland", (690, 735), f_it_small, (230, 225, 200))
img.save(out)
print(img.size)
