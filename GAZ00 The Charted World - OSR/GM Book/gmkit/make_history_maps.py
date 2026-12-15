"""Draw the Part II history maps over the book's hex map.

Usage: python3 make_history_maps.py

Reads planning/archive/experimental/New World Hex No Names.png, takes out what
belongs to 1000 AC (borders, cities, capitals, roads), tones the rest to
ink on cream, and draws each history map's shading, arrows and labels on
it. Writes img/gm14N_plate_map_<name>.jpg. Coordinates are on a
1098px-wide copy of the map (the source is 4392 wide; the work copy 2196).
"""
import math
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = '../../../planning/archive/experimental/New World Hex No Names.png'
K = 2  # work copy = 2 x thumbnail coordinates
INK = (28, 23, 18)
PAPER = (251, 246, 234)
RED = (139, 26, 26)
F = 'fonts/'


def clean():
    """The hex map at half size, in colour, with 1000 AC's marks taken out."""
    src = Image.open(SRC).convert('RGB').resize((2196, 3016), Image.LANCZOS)
    im = np.array(src)
    im[2000:2910, 1560:2120] = (120, 200, 245)  # the old map's key box becomes sea
    r, g, b = [im[..., i].astype(int) for i in range(3)]
    modern = (((r > 150) & (g < 100) & (b < 100))          # borders, capitals
              | ((r < 60) & (g < 60) & (b < 60))            # cities, frame
              | ((r > 238) & (g > 238) & (b > 238))         # the white rings round cities
              | ((abs(r - g) < 14) & (abs(g - b) < 14) & (r > 60) & (r < 180)))  # roads
    mask = cv2.dilate(modern.astype(np.uint8) * 255, np.ones((7, 7), np.uint8))
    return cv2.inpaint(im[..., ::-1].copy(), mask, 5, cv2.INPAINT_TELEA)[..., ::-1]


def tone(im, coast=3):
    """Colour hex map -> ink on cream: pale land, grey-blue sea, inked coasts."""
    r, g, b = [im[..., i].astype(float) for i in range(3)]
    sea = (b > r + 40) & (b > g)
    blue = sea
    sea = cv2.morphologyEx(sea.astype(np.uint8), cv2.MORPH_OPEN, np.ones((13, 13), np.uint8)) > 0
    river = blue & ~cv2.dilate(sea.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    desert = (r > 230) & (g > 180) & (g < 225) & (b > 100) & (b < 160)
    lum = (0.3 * r + 0.59 * g + 0.11 * b) / 255
    # land: ink on paper, lightened so only the terrain marks read dark
    t = np.clip((lum - 0.25) / 0.6, 0, 1) ** 0.6
    out = np.zeros_like(im, dtype=float)
    for i in range(3):
        land = INK[i] + (PAPER[i] - INK[i]) * (0.55 + 0.45 * t)
        water = PAPER[i] * 0.86 + (120, 140, 150)[i] * 0.14
        land = np.where(desert, PAPER[i] * 0.88 + (205, 170, 110)[i] * 0.12, land)  # sand
        out[..., i] = np.where(sea, water, land)
    # a coastline in ink
    edge = cv2.morphologyEx(sea.astype(np.uint8), cv2.MORPH_GRADIENT, np.ones((coast, coast), np.uint8)) > 0
    out[edge] = INK
    out[river] = (95, 115, 130)
    return Image.fromarray(out.astype(np.uint8)), desert


def base():
    return tone(clean())


def font(name, size):
    return ImageFont.truetype(F + name, size)


def text(d, xy, s, size, color=INK, name='EBGaramond-Bold.ttf', anchor='mm', halo=True):
    f = font(name, size)
    if halo:
        d.text(xy, s, font=f, fill=color, anchor=anchor, stroke_width=max(3, size // 8), stroke_fill=PAPER)
    else:
        d.text(xy, s, font=f, fill=color, anchor=anchor)


def arrow(d, pts, color=RED, width=9, head=34, dash=None):
    """A curved arrow through thumbnail points, drawn as a smooth Catmull-Rom line."""
    p = [(x * K, y * K) for x, y in pts]
    line = []
    for i in range(len(p) - 1):
        p0, p1, p2, p3 = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, len(p) - 1)]
        for s in range(20):
            t = s / 20
            line.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t
                                     + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                                     + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in range(2)))
    line.append(p[-1])
    (x1, y1), (x2, y2) = line[-4], line[-1]
    a = math.atan2(y2 - y1, x2 - x1)
    stop = (x2 - head * 0.8 * math.cos(a), y2 - head * 0.8 * math.sin(a))
    body = [q for q in line if math.dist(q, p[-1]) > head * 0.8] + [stop]
    if dash:
        acc, on = 0, True
        for q0, q1 in zip(body, body[1:]):
            if on:
                d.line([q0, q1], fill=color, width=width)
            acc += math.dist(q0, q1)
            if acc > dash:
                acc, on = 0, not on
    else:
        d.line(body, fill=color, width=width, joint='curve')
    d.polygon([(x2, y2),
               (x2 - head * math.cos(a - 0.45), y2 - head * math.sin(a - 0.45)),
               (x2 - head * math.cos(a + 0.45), y2 - head * math.sin(a + 0.45))], fill=color)


def title(im, lines, corner='tl'):
    d = ImageDraw.Draw(im)
    f1, f2 = font('UncialAntiqua-Regular.ttf', 64), font('EBGaramond-Italic.ttf', 40)
    w = max(d.textlength(lines[0], font=f1), d.textlength(lines[1], font=f2)) + 70
    x0, y0 = (40, 40) if corner == 'tl' else (im.width - w - 40, im.height - 190)
    d.rectangle((x0, y0, x0 + w, y0 + 150), fill=PAPER, outline=INK, width=4)
    d.rectangle((x0 + 10, y0 + 10, x0 + w - 10, y0 + 140), outline=INK, width=1)
    d.text((x0 + w / 2, y0 + 62), lines[0], font=f1, fill=RED, anchor='mm')
    d.text((x0 + w / 2, y0 + 112), lines[1], font=f2, fill=INK, anchor='mm')


def legend(im, items):
    """A key in the lower left corner: (kind, label), kind one of
    area, hatch, solid, dash, ink, inkdash, river."""
    d = ImageDraw.Draw(im)
    f = font('EBGaramond-Regular.ttf', 34)
    fh = font('EBGaramond-Bold.ttf', 36)
    row, sw = 54, 90
    w = max(d.textlength(t, font=f) for _, t in items) + sw + 90
    h = row * len(items) + 100
    x0, y1 = 40, im.height - 40
    y0 = y1 - h
    d.rectangle((x0, y0, x0 + w, y1), fill=PAPER, outline=INK, width=4)
    d.rectangle((x0 + 10, y0 + 10, x0 + w - 10, y1 - 10), outline=INK, width=1)
    d.text((x0 + w / 2, y0 + 48), 'Key', font=fh, fill=INK, anchor='mm')
    for i, (kind, label) in enumerate(items):
        y = y0 + 100 + i * row
        a, b = x0 + 32, x0 + 32 + sw
        if kind == 'area':
            d.rectangle((a, y - 16, b, y + 16), fill=(220, 184, 174), outline=RED, width=2)
        elif kind == 'hatch':
            d.rectangle((a, y - 16, b, y + 16), fill=PAPER, outline=(40, 70, 95), width=2)
            for x in range(a - 32, b, 12):
                d.line([(max(x, a), y - 16 + max(0, a - x)), (min(x + 32, b), y + 16 - max(0, x + 32 - b))], fill=(90, 120, 140), width=2)
        elif kind == 'river':
            d.line((a, y, b, y), fill=(40, 70, 95), width=8)
        else:
            color = INK if kind in ('ink', 'inkdash') else RED
            if kind in ('dash', 'inkdash'):
                for x in range(a, b - 30, 34):
                    d.line((x, y, min(x + 20, b - 24), y), fill=color, width=8)
            else:
                d.line((a, y, b - 24, y), fill=color, width=8 if kind == 'solid' else 6)
            d.polygon([(b, y), (b - 30, y - 14), (b - 30, y + 14)], fill=color)
        d.text((b + 24, y), label, font=f, fill=INK, anchor='lm')


def nekhara(img, desert):
    # Nekhara's heartland: the desert of today, shaded red
    m = cv2.dilate(desert.astype(np.uint8), np.ones((9, 9), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
    # and the river country south of the mountains, down to the sea
    a = np.array(img).astype(float)
    water = np.array([PAPER[i] * 0.86 + (120, 140, 150)[i] * 0.14 for i in range(3)]).astype(np.uint8)
    land = ~np.all(np.abs(a - water) <= 1.5, axis=2)
    poly = [(2 * x, 2 * y) for x, y in [(690, 555), (962, 555), (968, 640), (905, 662), (860, 690), (830, 706),
                                         (780, 706), (735, 690), (695, 668), (680, 620)]]
    coast = Image.new('L', img.size, 0)
    cd = ImageDraw.Draw(coast)
    for i in range(0, 60):  # whole hexes, as the desert's edge is
        for j in range(-41, 0):
            x = LAT['x0'] + LAT['xs'] * i
            y = LAT['y0'] + LAT['ys'] * j + (LAT['od'] if i % 2 else 0)
            if inside(poly, x, y):
                cd.polygon(hexagon(x, y, HEX + 1), fill=1)
    m = ((m > 0) | ((np.array(coast) > 0) & land)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    for i in range(3):
        a[..., i] = np.where(m > 0, a[..., i] * 0.72 + RED[i] * 0.28, a[..., i])
    img = Image.fromarray(a.astype(np.uint8))
    d = ImageDraw.Draw(img)
    contours, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    for c in contours:
        if len(c) > 50:
            d.line([tuple(p[0]) for p in c] + [tuple(c[0][0])], fill=RED, width=5)
    # the lost river, through the oases of today to the sea
    arrow(d, [(655, 360), (700, 420), (763, 476), (830, 495), (880, 500), (958, 530)],
          color=(40, 70, 95), width=8, head=0.1)
    text(d, (2 * 800, 2 * 520), 'the river Nekhara', 30, (40, 70, 95), 'EBGaramond-BoldItalic.ttf')
    text(d, (2 * 790, 2 * 430), 'NEKHARA', 74, RED)
    # armies north, fleets south, the colony east
    arrow(d, [(850, 430), (860, 360), (875, 300), (905, 262)])
    text(d, (2 * 930, 2 * 250), 'the Fjordlands enslaved', 30)
    arrow(d, [(745, 650), (712, 690), (680, 725), (630, 775), (582, 812)], dash=26)
    text(d, (2 * 590, 2 * 848), 'fleets to the southern islands', 30)
    text(d, (2 * 590, 2 * 869), 'Maldred\u2019s colony', 26, INK, 'EBGaramond-Italic.ttf')
    arrow(d, [(915, 535), (965, 545), (1010, 552), (1058, 552)], dash=26)
    text(d, (2 * 1010, 2 * 575), 'to the colony', 28)
    text(d, (2 * 1010, 2 * 595), 'of Amaret', 28)
    # the Sabuti and the Tuath
    text(d, (2 * 455, 2 * 545), 'Sabuti', 34, INK, 'EBGaramond-BoldItalic.ttf')
    text(d, (2 * 455, 2 * 566), 'Corrach Mountains', 24, INK, 'EBGaramond-Italic.ttf')
    text(d, (2 * 560, 2 * 625), 'the Tuath', 34, INK, 'EBGaramond-BoldItalic.ttf')
    arrow(d, [(470, 575), (500, 600), (530, 615)], color=INK, width=6, head=26)
    crop = (2 * 300, 2 * 30, 2 * 1066, 2 * 1090)
    img = img.crop(crop)
    title(img, ['Nekhara', 'at its height, about 1000 BC'])
    legend(img, [('area', 'Nekhara\u2019s own land'), ('river', 'the river, now lost'),
                 ('solid', 'conquest by land'), ('dash', 'voyages of fleets and colonists'),
                 ('ink', 'the Sabuti\u2019s mission')])
    return img


def smooth(pts, k=2):
    """A closed smooth outline through sketch points (scaled by k)."""
    pts = [(x * k, y * k) for x, y in pts]
    out, n = [], len(pts)
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        for st in range(16):
            t = st / 16
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t
                                    + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in range(2)))
    return out


# --- Ys-Morath and the north -------------------------------------------------
# The land beyond the map's top edge (layout approved 2026-12-12) is drawn as
# more of the same hex map: the source's own hex tiles, on its own grid, so the
# north and the book's lands read as one map. Sketch coordinates: 1100 x 1270,
# with the book's map in the box x 200-900, y 1000 down. The canvas is the
# half-size hex map's scale (2.96 canvas px per sketch px); the finished map
# is 2 px per sketch px.

LAT = dict(x0=473.76 / 2, xs=78.139 / 2, y0=3665.83 / 2, ys=90.139 / 2, od=45.13 / 2)
HEX = 78.139 / 3  # half-size hex radius (corner to centre)
TILE_IJ = {'mountain': (21, -26), 'steppe': (17, -34), 'forest': (12, -21), 'hills': (2, -34), 'desert': (41, -17)}
SK = 2.96          # canvas px per sketch px
BAND = (65, 65, 2131, 1880)  # the book's whole map, down to Corallis: half-size source box
BX, BY = 592, 2960          # where that box sits on the canvas
CW, CH = 3256, BY + BAND[3] - BAND[1]
SEA_C, SEA_LINE = (120, 200, 245), (104, 171, 209)

LAND_A = [(-60, 1000), (-60, 270), (110, 235), (200, 245), (240, 190), (290, 182), (305, 245), (430, 255),
          (540, 225), (610, 190), (690, 215), (720, 300), (700, 420), (690, 560), (700, 700), (700, 850), (666, 1000)]
LAND_W = [(-60, 990), (215, 990), (215, 1380), (170, 1415), (133, 1450), (60, 1468), (0, 1475), (-60, 1500)]  # west of the map, as on the Long Walk
LAND_B = [(760, -60), (1160, -60), (1160, 1000), (980, 1000), (900, 940), (850, 860), (820, 740), (800, 600),
          (780, 470), (740, 330), (720, 250), (700, 160), (720, 60)]
REALM = [(-20, 300), (120, 250), (240, 215), (300, 255), (450, 262), (560, 238), (650, 250), (695, 330),
         (690, 470), (700, 600), (640, 700), (520, 760), (420, 800), (300, 780), (200, 740), (110, 770), (-20, 700)]
ICE = [(-60, 560), (150, 530), (300, 545), (450, 520), (600, 500), (700, 470), (800, 430), (1160, 420)]
TERRAIN = [  # first match wins; sketch coordinates
    ('mountain', [(200, 1010), (420, 1010), (390, 900), (300, 820), (230, 720), (160, 560), (100, 420),
                  (20, 400), (10, 600), (90, 800), (150, 950)]),
    ('mountain', [(820, 60), (1000, 30), (1100, 200), (990, 300), (880, 240)]),
    ('mountain', [(1050, 420), (1120, 440), (1120, 880), (1080, 900), (1040, 800), (1060, 700), (1020, 600), (1045, 500)]),
    ('hills', [(205, 150), (330, 150), (330, 270), (205, 270)]),
    ('hills', [(430, 820), (620, 800), (665, 900), (600, 1000), (450, 990)]),
    ('hills', [(860, 520), (960, 500), (1010, 700), (900, 760)]),
    ('hills', [(740, -20), (1120, -20), (1120, 380), (1040, 430), (930, 400), (840, 430), (770, 380), (745, 200)]),
    ('forest', [(300, 450), (520, 430), (560, 600), (380, 640), (280, 560)]),
    ('forest', [(870, 780), (1040, 760), (1060, 990), (940, 960)]),
    ('steppe', [(380, 780), (700, 760), (700, 1000), (400, 1000)]),
]
CRADLE = [(252, 885), (275, 868), (310, 872), (338, 888), (330, 910), (300, 918), (268, 908)]
RIVERS = [[(205, 730), (240, 600), (255, 460), (275, 330), (300, 262)],
          [(470, 830), (560, 862), (640, 880), (700, 872), (740, 868)],
          [(322, 912), (345, 950), (370, 985), (389, 1012)],
          [(1050, 600), (980, 645), (900, 690), (838, 712), (795, 728)]]


from types import SimpleNamespace

YS = SimpleNamespace(LAT=LAT, HEX=HEX, SK=SK, BAND=BAND, BX=BX, BY=BY, CW=CW, CH=CH, TILES=TILE_IJ,
                     LANDS=[LAND_A, LAND_B, LAND_W], LAKES=[CRADLE], TERRAIN=TERRAIN, RIVERS=RIVERS,
                     ICE=ICE, REALM=REALM)
G = YS


def meander(pts, seed=0):
    """A river through sketch points: a smooth line with bends, in canvas px."""
    rnd = np.random.default_rng(seed)
    fine = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(2, int(math.dist((x0, y0), (x1, y1)) / 14))
        for k in range(n):
            t = k / n
            fine.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t))
    fine.append(pts[-1])
    out = []
    for k, (x, y) in enumerate(fine):
        if 0 < k < len(fine) - 1:
            (xa, ya), (xb, yb) = fine[k - 1], fine[k + 1]
            nx, ny = -(yb - ya), xb - xa
            nn = math.hypot(nx, ny) or 1
            w = rnd.uniform(-7, 7)
            x, y = x + nx / nn * w, y + ny / nn * w
        out.append((x, y))
    # smooth the jitter (open Catmull-Rom)
    res = []
    for k in range(len(out) - 1):
        p0, p1, p2, p3 = out[max(k - 1, 0)], out[k], out[k + 1], out[min(k + 2, len(out) - 1)]
        for st in range(8):
            t = st / 8
            res.append(tuple(G.SK * 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                                         + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in range(2)))
    res.append((out[-1][0] * G.SK, out[-1][1] * G.SK))
    return res


TODAY = [  # today's names on the book's map, where the main map sets them (1098px-wide coordinates)
    ('VEYRECOURT', (232, 124)), ('TORGHUL KHANATE', (510, 165)), ('SKALDMARK', (636, 44)),
    ('AUSTRHEIM', (862, 108)), ('VESTHAVN', (770, 252)), ('SUNDVIK', (930, 356)), ('DEEPCAIRN', (690, 336)),
    ('THE SHATTERED|REACH', (307, 291)), ('CALLOWMERE', (140, 426)), ('SYLVAINE', (474, 433)),
    ('TAVORUK', (86, 539)), ('MARCH OF|VALDREN', (560, 566)), ('THE FIVE|HOLLOWS', (312, 616)),
    ('QASIRAH', (862, 501)), ('AURELION', (905, 813)), ('CORALLIS', (307, 889)), ('SALTMERE', (636, 846))]


def lattice():
    """Every hex centre on the canvas: (i, j, x, y)."""
    ox = G.LAT['x0'] - G.BAND[0] + G.BX
    oy = G.LAT['y0'] - G.BAND[1] + G.BY
    for i in range(-80, 120):
        for j in range(-200, 140):
            x = ox + G.LAT['xs'] * i
            y = oy + G.LAT['ys'] * j + (G.LAT['od'] if i % 2 else 0)
            if -G.HEX < x < G.CW + G.HEX and -G.HEX < y < G.CH + G.HEX:
                yield i, j, x, y


def hexagon(x, y, r):
    return [(x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))) for a in range(0, 360, 60)]


def noisy(pts, amp=7):
    """A closed outline through sketch points, smoothed, with a coast's wobble, in canvas px."""
    sm = smooth(pts, 1)
    out, acc = [], 0.0
    for k, (x, y) in enumerate(sm):
        x0, y0 = sm[k - 1]
        x1, y1 = sm[(k + 1) % len(sm)]
        acc += math.dist((x0, y0), (x, y))
        nx, ny = -(y1 - y0), x1 - x0
        n = math.hypot(nx, ny) or 1
        w = amp * (0.6 * math.sin(acc / 23) + 0.3 * math.sin(acc / 9 + 1.3) + 0.2 * math.sin(acc / 4.1 + 0.4))
        out.append(((x + nx / n * w) * G.SK, (y + ny / n * w) * G.SK))
    return out


def inside(poly, x, y):
    return cv2.pointPolygonTest(np.array(poly, np.float32), (float(x), float(y)), False) >= 0


def north_canvas(src):
    """The coloured canvas: hex terrain for the north, the book's map below. Also returns
    each hex's (centre, terrain, land) for the borders drawn later."""
    cv = np.zeros((G.CH, G.CW, 3), np.uint8)
    cv[:] = SEA_C
    band = src[G.BAND[1]:G.BAND[3], G.BAND[0]:G.BAND[2]]
    cv[G.BY:G.BY + band.shape[0], G.BX:G.BX + band.shape[1]] = band
    # where land is: the sketch's coasts above the map's edge, the map itself below,
    # more land to its west, sea to its east
    land = Image.new('L', (G.CW, G.CH), 0)
    ld = ImageDraw.Draw(land)
    for poly in G.LANDS:
        ld.polygon(noisy(poly), fill=255)
    land = np.array(land) > 0
    bb = band.astype(int)
    land[G.BY:G.BY + band.shape[0], G.BX:G.BX + band.shape[1]] = ~((bb[..., 2] > bb[..., 0] + 40) & (bb[..., 2] > bb[..., 1]))
    lake = Image.new('L', (G.CW, G.CH), 0)
    for lk in G.LAKES:
        ImageDraw.Draw(lake).polygon(noisy(lk, 4), fill=255)
    land &= ~(np.array(lake) > 0)
    # the tiles: each terrain's hex, cut from the source on its own grid
    tiles = {}
    r = int(G.HEX + 3)
    for name, (i, j) in G.TILES.items():
        x = G.LAT['x0'] + G.LAT['xs'] * i
        y = G.LAT['y0'] + G.LAT['ys'] * j + (G.LAT['od'] if i % 2 else 0)
        tiles[name] = (src[int(round(y)) - r:int(round(y)) + r + 1, int(round(x)) - r:int(round(x)) + r + 1], x % 1, y % 1)
    q = max(3, int(G.HEX / 3))
    ref = {k: v[0][r - q:r + q + 1, r - q:r + q + 1].reshape(-1, 3).mean(0) for k, v in tiles.items()}
    ref['clear'] = np.array([150, 200, 100])
    ref['sea'] = np.array(SEA_C)
    cells = []
    sea_hex = Image.new('RGB', (G.CW, G.CH), SEA_C)
    sd = ImageDraw.Draw(sea_hex)
    paint = Image.new('RGB', (G.CW, G.CH))
    pmask = Image.new('L', (G.CW, G.CH), 0)
    pd, md = ImageDraw.Draw(paint), ImageDraw.Draw(pmask)
    for i, j, x, y in lattice():
        sd.polygon(hexagon(x, y, G.HEX), outline=SEA_LINE, width=max(1, round(G.HEX / 13)))
        bx1, by1 = G.BX + band.shape[1], G.BY + band.shape[0]
        in_map = G.BX + G.HEX <= x <= bx1 - G.HEX and G.BY + G.LAT['ys'] / 2 <= y <= by1 - G.LAT['ys'] / 2
        if in_map:
            cells.append((i, j, x, y, None))
            continue
        sx, sy = x / G.SK, y / G.SK
        if G.BX <= x <= bx1 and G.BY <= y <= by1:  # a hex on the map's edge: match the map
            m = max(2, int(G.HEX / 4))
            patch = cv[int(y) - m:int(y) + m + 1, int(x) - m:int(x) + m + 1].reshape(-1, 3).mean(0)
            kind = min(ref, key=lambda k: np.linalg.norm(ref[k] - patch))
        else:
            kind = next((k for k, poly in G.TERRAIN if inside(poly, sx, sy)), 'clear')
        cells.append((i, j, x, y, kind))
        if kind == 'sea':
            continue
        hx = hexagon(x, y, G.HEX + 1)
        md.polygon(hx, fill=255)
        if kind == 'clear':
            pd.polygon(hx, fill=(150, 200, 100), outline=(120, 170, 80), width=max(1, round(G.HEX / 13)))
        else:
            t, fx, fy = tiles[kind]
            dx, dy = x % 1 - fx, y % 1 - fy
            tile = Image.fromarray(t).transform(t.shape[1::-1], Image.AFFINE, (1, 0, -dx, 0, 1, -dy), Image.BILINEAR)
            tm = Image.new('L', tile.size, 0)
            ImageDraw.Draw(tm).polygon(hexagon(r + dx, r + dy, G.HEX + 1), fill=255)
            paint.paste(tile, (int(x) - r, int(y) - r), tm)
    out = np.array(sea_hex)
    synth = np.array(pmask) > 0
    out = np.where((synth & land)[..., None], np.array(paint), out)
    keep = np.zeros_like(synth)
    keep[G.BY:G.BY + band.shape[0], G.BX:G.BX + band.shape[1]] = True
    keep &= ~synth
    out = np.where(keep[..., None], cv, out)
    out[~land & synth] = np.array(sea_hex)[~land & synth]
    # rivers, then the Cradle
    img = Image.fromarray(out)
    d = ImageDraw.Draw(img)
    for n, rv in enumerate(G.RIVERS):
        pts = meander(rv, seed=n)
        for k, (p0, p1) in enumerate(zip(pts, pts[1:])):
            d.line([p0, p1], fill=SEA_C, width=round(4 + 5 * k / len(pts)))
    for lk in G.LAKES:
        d.polygon(noisy(lk, 4), fill=SEA_C)
    return np.array(img), cells


def hex_border(d, cells, members, color, width, f):
    """Outline a set of hexes along their edges (scaled by f)."""
    pos = {(i, j): (x, y) for i, j, x, y, _ in cells}
    for (i, j) in members:
        x, y = pos[(i, j)]
        odd = i % 2
        for di, dj in ((0, -1), (0, 1), (-1, -1 + odd), (-1, odd), (1, -1 + odd), (1, odd)):
            if (i + di, j + dj) in members:
                continue
            a = math.atan2(G.LAT['ys'] * dj + (G.LAT['od'] * ((i + di) % 2 - odd)), G.LAT['xs'] * di)
            p = [(x + G.HEX * math.cos(a + s * math.pi / 6) / math.cos(math.pi / 6) * math.cos(math.pi / 6),
                  y + G.HEX * math.sin(a + s * math.pi / 6)) for s in (-1, 1)]
            p = [(x + G.HEX * math.cos(a + s * math.pi / 6), y + G.HEX * math.sin(a + s * math.pi / 6)) for s in (-1, 1)]
            d.line([(q[0] * f, q[1] * f) for q in p], fill=color, width=width)


def ice_y(x):
    for (x0, y0), (x1, y1) in zip(G.ICE, G.ICE[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return G.ICE[-1][1]


def castle(d, x, y, s, color):
    """A small walled city: three towers on a wall."""
    d.rectangle((x - 1.1 * s, y - 0.2 * s, x + 1.1 * s, y + 0.6 * s), fill=color)
    for tx, h in ((-0.85, 1.0), (0, 1.5), (0.85, 1.0)):
        d.rectangle((x + (tx - 0.25) * s, y - h * s, x + (tx + 0.25) * s, y), fill=color)
        d.polygon([(x + (tx - 0.32) * s, y - h * s), (x + (tx + 0.32) * s, y - h * s), (x + tx * s, y - (h + 0.55) * s)], fill=color)
    d.rectangle((x - 0.18 * s, y + 0.15 * s, x + 0.18 * s, y + 0.6 * s), fill=PAPER)


def ysmorath(_img=None):
    src = clean()
    canvas, cells = north_canvas(src)
    img, _ = tone(canvas, coast=5)
    f = 2200 / G.CW
    img = img.resize((2200, round(G.CH * f)), Image.LANCZOS)
    # Ys-Morath at its height: a tint and a border along hex edges
    realm_poly = [(x * G.SK, y * G.SK) for x, y in smooth(G.REALM, 1)]
    land_kind = {(i, j): k for i, j, x, y, k in cells}
    realm = {(i, j) for i, j, x, y, k in cells if k not in (None, 'sea') and inside(realm_poly, x, y)}
    ice = {(i, j) for i, j, x, y, k in cells if y / G.SK < ice_y(x / G.SK)}
    tint = Image.new('L', img.size, 0)
    td = ImageDraw.Draw(tint)
    pos = {(i, j): (x, y) for i, j, x, y, _ in cells}
    for c in realm:
        td.polygon([(px * f, py * f) for px, py in hexagon(*pos[c], G.HEX + 0.8)], fill=255)
    a = np.array(img).astype(float)
    m = np.array(tint) > 0
    for k in range(3):
        a[..., k] = np.where(m, a[..., k] * 0.7 + RED[k] * 0.3, a[..., k])
    img = Image.fromarray(a.astype(np.uint8))
    # today's borders, faint, on the book's own map
    raw = np.array(Image.open(SRC).convert('RGB').resize((2196, 3016), Image.LANCZOS)).astype(int)
    raw = raw[G.BAND[1]:G.BAND[3], G.BAND[0]:G.BAND[2]]
    red = ((raw[..., 0] > 150) & (raw[..., 1] < 100) & (raw[..., 2] < 100)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(red, 8)
    red = np.isin(lab, [k for k in range(1, n) if st[k, 4] > 400])
    bm = np.zeros((G.CH, G.CW), np.uint8)
    bm[G.BY:G.BY + red.shape[0], G.BX:G.BX + red.shape[1]] = red * 255
    bm = np.array(Image.fromarray(bm).resize(img.size, Image.LANCZOS)) / 255.0 * 0.55
    a = np.array(img).astype(float)
    for k in range(3):
        a[..., k] = a[..., k] * (1 - bm) + (200, 90, 80)[k] * bm
    img = Image.fromarray(a.astype(np.uint8))
    # today's ice: hatched hexes
    im2 = Image.new('L', img.size, 0)
    id2 = ImageDraw.Draw(im2)
    for c in ice:
        id2.polygon([(px * f, py * f) for px, py in hexagon(*pos[c], G.HEX + 0.8)], fill=255)
    hatch = Image.new('L', img.size, 0)
    hd = ImageDraw.Draw(hatch)
    for x in range(-img.height, img.width, 22):
        hd.line([(x, 0), (x + img.height, img.height)], fill=255, width=3)
    hm = Image.fromarray(((np.array(hatch) > 0) & (np.array(im2) > 0)).astype(np.uint8) * 255)
    img.paste((90, 120, 140), mask=hm)
    d = ImageDraw.Draw(img)
    hex_border(d, cells, ice, (40, 70, 95), 5, f)
    hex_border(d, cells, realm, RED, 6, f)
    # the edge of the book's own map
    x0, y0, x1 = G.BX * f, G.BY * f, (G.BX + G.BAND[2] - G.BAND[0]) * f
    for x in range(int(x0), int(x1), 28):
        d.line([(x, y0), (min(x + 14, x1), y0)], fill=INK, width=3)
    for xx in (x0, x1):
        for y in range(int(y0), img.height, 28):
            d.line([(xx, y), (xx, y + 14)], fill=INK, width=3)
    # places (sketch coordinates, 2 px each)
    T = lambda xy, s, sz=52, c=INK, fn='EBGaramond-Bold.ttf': text(d, (xy[0] * 2, xy[1] * 2), s, sz, c, fn)
    dot = lambda x, y, c=INK: d.ellipse((x * 2 - 14, y * 2 - 14, x * 2 + 14, y * 2 + 14), fill=c, outline=PAPER, width=3)
    castle(d, 270 * 2, 215 * 2, 22, RED)
    T((270, 150), 'Ys', 84, RED, 'UncialAntiqua-Regular.ttf')
    T((420, 400), 'YS-MORATH', 104, RED)
    T((520, 75), 'the Northern Sea', 66, INK, 'EBGaramond-BoldItalic.ttf')
    T((520, 108), 'where the dragon ships ruled', 46, INK, 'EBGaramond-Italic.ttf')
    T((930, 120), 'the Rimewastes', 70, INK, 'EBGaramond-BoldItalic.ttf')
    T((960, 640), 'Frostholm', 62, INK, 'EBGaramond-BoldItalic.ttf')
    T((760, 930), 'the Great Bay', 46, INK, 'EBGaramond-BoldItalic.ttf')
    dot(130, 600); T((130, 632), 'Morathine refuge', 44); T((130, 658), 'after 3000 BC', 36, INK, 'EBGaramond-Italic.ttf')
    dot(470, 590); T((470, 622), 'the elven colony', 44)
    T((585, 690), 'human thralls', 44)
    dot(520, 860); T((520, 892), 'Grakmur', 50); T((520, 918), 'from 2400 BC', 36, INK, 'EBGaramond-Italic.ttf')
    T((205, 900), 'the Cradle', 48); T((205, 925), 'about 1300 BC', 36, INK, 'EBGaramond-Italic.ttf')
    T((95, 1150), '← to the Eldwood', 40, INK, 'EBGaramond-Italic.ttf')
    T((330, 1018), 'the lands of this book, with today’s names', 40, INK, 'EBGaramond-BoldItalic.ttf')
    arrow(d, [(560, 620), (650, 520), (760, 380), (860, 260)], color=INK, width=8, head=36)
    T((690, 300), 'runaway beastmen, 3200 BC', 40, INK, 'EBGaramond-BoldItalic.ttf')
    arrow(d, [(890, 300), (870, 520), (760, 760), (550, 855)], color=INK, width=8, head=36, dash=26)
    T((700, 800), 'their return, 2400 BC', 40, INK, 'EBGaramond-BoldItalic.ttf')
    # today's names on the book's own lands, as the main map sets them
    for name, (tx, ty) in TODAY:
        fx, fy = (2 * tx - G.BAND[0] + G.BX) * f, (2 * ty - G.BAND[1] + G.BY) * f
        for k, line in enumerate(name.split('|')):
            text(d, (fx, fy + k * 30 - (len(name.split('|')) - 1) * 15), line, 28, INK, 'EBGaramond-Bold.ttf')
    title(img, ['Ys-Morath', 'and the north, 3500–1300 BC'])
    legend(img, [('area', 'Ys-Morath at its height'), ('hatch', 'the ice today, over Ys'),
                 ('ink', 'the beastmen’s flight'), ('inkdash', 'and their return')])
    return img


# --- The Long Walk -------------------------------------------------------------
# The south and west beyond the map (layout approved 2026-12-12): the southern
# continent across the Sea of Ashmaw, with Pyrrhenna in its west and the elves'
# first homeland under the polar ice; west of the map Kesaria, a desert, Kharesh
# and, far to the north-west, the Eldwood. Sketch 1100 x 1450, the book's map in
# the box x 560-980, y 60-595; drawn on the quarter-size hex map's scale.
LW_SK = 1036 / 420
LW = SimpleNamespace(
    LAT={k: v / 2 for k, v in LAT.items()}, HEX=HEX / 2, SK=LW_SK, BAND=(30, 30, 1066, 1350),
    BX=round(560 * LW_SK), BY=round(60 * LW_SK), CW=round(1100 * LW_SK), CH=round(1450 * LW_SK), TILES=TILE_IJ,
    LANDS=[[(-40, -40), (850, -40), (850, 62), (600, 62), (570, 120), (565, 291), (520, 330), (440, 345),
            (380, 390), (300, 420), (200, 440), (100, 430), (-40, 450)],
           [(-40, 900), (80, 860), (200, 880), (330, 840), (470, 860), (600, 830), (760, 800), (900, 820),
            (1020, 790), (1140, 800), (1140, 1500), (-40, 1500)],
           [(940, -40), (1140, -40), (1140, 62), (1028, 62), (980, 24)]],  # Frostholm's tip, as on Ys-Morath
    LAKES=[],
    TERRAIN=[('forest', [(40, 110), (110, 85), (200, 95), (230, 150), (200, 205), (110, 215), (45, 190)]),
             ('desert', [(250, 215), (330, 195), (420, 215), (440, 270), (400, 330), (320, 345), (250, 315), (235, 260)]),
             ('mountain', [(220, 90), (330, 70), (470, 100), (500, 150), (430, 165), (330, 140), (240, 160)]),
             ('hills', [(100, 300), (230, 285), (250, 380), (150, 415), (80, 370)]),
             ('forest', [(600, 820), (760, 790), (900, 810), (1140, 780), (1140, 900), (1040, 960), (930, 920), (820, 975), (700, 930), (630, 960)]),
             ('mountain', [(220, 1000), (330, 960), (420, 1000), (400, 1090), (280, 1100), (210, 1060)]),
             ('hills', [(140, 900), (260, 860), (400, 880), (560, 860), (590, 930), (520, 990), (440, 960), (330, 1000), (230, 980), (150, 1010)]),
             ('steppe', [(-40, 1130), (120, 1090), (300, 1140), (460, 1110), (640, 1150), (820, 1100), (1000, 1130), (1140, 1110), (1140, 1240), (-40, 1240)])],
    RIVERS=[[(330, 1040), (270, 980), (220, 930), (190, 878)],
            [(820, 1160), (780, 1040), (740, 930), (720, 845)],
            [(520, 130), (480, 200), (450, 300), (430, 352)]],
    ICE=None, REALM=None)
LW_ICE = 1240  # the polar ice today, south of this line (sketch y)


def long_walk(_img=None):
    global G
    G = LW
    try:
        src = np.array(Image.fromarray(clean()).resize((1098, 1508), Image.LANCZOS))
        canvas, cells = north_canvas(src)
        img, _ = tone(canvas, coast=3)
        f = 2200 / G.CW
        img = img.resize((2200, round(G.CH * f)), Image.LANCZOS)
        pos = {(i, j): (x, y) for i, j, x, y, _ in cells}
        # today's borders, faint, on the book's map
        raw = np.array(Image.open(SRC).convert('RGB').resize((1098, 1508), Image.LANCZOS)).astype(int)
        raw = raw[G.BAND[1]:G.BAND[3], G.BAND[0]:G.BAND[2]]
        red = ((raw[..., 0] > 150) & (raw[..., 1] < 100) & (raw[..., 2] < 100)).astype(np.uint8)
        n, lab, st, _ = cv2.connectedComponentsWithStats(red, 8)
        red = np.isin(lab, [k for k in range(1, n) if st[k, 4] > 100])
        bm = np.zeros((G.CH, G.CW), np.uint8)
        bm[G.BY:G.BY + red.shape[0], G.BX:G.BX + red.shape[1]] = red * 255
        bm = np.array(Image.fromarray(bm).resize(img.size, Image.LANCZOS)) / 255.0 * 0.55
        a = np.array(img).astype(float)
        for k in range(3):
            a[..., k] = a[..., k] * (1 - bm) + (200, 90, 80)[k] * bm
        img = Image.fromarray(a.astype(np.uint8))
        # the polar ice of today, hatched
        ice = {(i, j) for i, j, x, y, k in cells if y / G.SK > LW_ICE}
        m = Image.new('L', img.size, 0)
        md = ImageDraw.Draw(m)
        for c in ice:
            md.polygon([(px * f, py * f) for px, py in hexagon(*pos[c], G.HEX + 0.8)], fill=255)
        hatch = Image.new('L', img.size, 0)
        hd = ImageDraw.Draw(hatch)
        for x in range(-img.height, img.width, 22):
            hd.line([(x, 0), (x + img.height, img.height)], fill=255, width=3)
        img.paste((90, 120, 140), mask=Image.fromarray(((np.array(hatch) > 0) & (np.array(m) > 0)).astype(np.uint8) * 255))
        d = ImageDraw.Draw(img)
        hex_border(d, cells, ice, (40, 70, 95), 5, f)
        # the book's map, framed, with today's names
        x0, y0 = G.BX * f, G.BY * f
        x1, y1 = (G.BX + G.BAND[2] - G.BAND[0]) * f, (G.BY + G.BAND[3] - G.BAND[1]) * f
        for xx in range(int(x0), int(x1), 24):
            for yy in (y0, y1):
                d.line([(xx, yy), (min(xx + 12, x1), yy)], fill=INK, width=3)
        for yy in range(int(y0), int(y1), 24):
            for xx in (x0, x1):
                d.line([(xx, yy), (xx, min(yy + 12, y1))], fill=INK, width=3)
        bk = lambda tx, ty: (2 * (560 + (tx - 30) / G.SK), 2 * (60 + (ty - 30) / G.SK))
        for name, (tx, ty) in [('CALLOWMERE', (140, 426)), ('SYLVAINE', (474, 433)), ('TAVORUK', (90, 610)),
                               ('VALDREN', (560, 566)), ('SALTMERE', (636, 846)), ('CORALLIS', (307, 889)),
                               ('AURELION', (905, 813)), ('QASIRAH', (862, 501)), ('VEYRECOURT', (232, 124)),
                               ('TORGHUL', (510, 165)), ('MISTVEIL ISLES', (500, 1215))]:
            text(d, bk(tx, ty), name, 22, INK, 'EBGaramond-Bold.ttf')
        T = lambda xy, s, sz=44, c=INK, fn='EBGaramond-Bold.ttf': text(d, (xy[0] * 2, xy[1] * 2), s, sz, c, fn)
        T((770, 618), 'the lands of this book', 38, INK, 'EBGaramond-BoldItalic.ttf')
        # the road
        valdren, tavoruk, reach = bk(470, 650), bk(36, 540), bk(300, 300)
        h = lambda p: (p[0] / 2, p[1] / 2)
        arrow(d, [(560, 1310), (430, 1140), (318, 1008)], width=10, head=40)
        arrow(d, [(322, 975), (420, 830), (600, 640), h(valdren)], width=10, head=40, dash=30)
        arrow(d, [h(valdren), h(bk(330, 610)), h(tavoruk), (480, 265), (400, 190), (290, 160), (238, 155)], width=10, head=40)
        # the flight from Ys-Morath
        arrow(d, [h(bk(310, -60)), h(bk(305, 120)), h(reach)], color=INK, width=7, head=30)
        T((700, 20), 'from Ys-Morath, 3000 BC', 32, INK, 'EBGaramond-BoldItalic.ttf')
        dot = lambda p, c=INK: d.ellipse((p[0] - 12, p[1] - 12, p[0] + 12, p[1] + 12), fill=c, outline=PAPER, width=3)
        dot(bk(520, 668))
        T(((bk(520, 668)[0]) / 2 + 85, bk(520, 668)[1] / 2 + 28), 'two clans stay', 28, INK, 'EBGaramond-BoldItalic.ttf')
        # places
        castle(d, 300 * 2, 990 * 2, 18, RED)
        T((300, 945), 'PYRRHENNA', 56, RED)
        T((130, 70), 'the Eldwood', 52, RED, 'EBGaramond-BoldItalic.ttf')
        T((480, 330), 'Kesaria', 44)
        T((335, 270), 'the desert', 34, INK, 'EBGaramond-Italic.ttf')
        T((165, 345), 'Kharesh', 44)
        T((330, 720), 'the Sea of Ashmaw', 52, INK, 'EBGaramond-BoldItalic.ttf')
        T((860, 890), 'the Southern Wilds', 44, INK, 'EBGaramond-BoldItalic.ttf')
        T((640, 1060), 'the southern continent', 50, INK, 'EBGaramond-BoldItalic.ttf')
        T((550, 1330), 'the elves’ first homeland, under the ice today', 46, RED)
        T((520, 1185), '1  the winter that did not end, 3000 BC', 36, RED, 'EBGaramond-BoldItalic.ttf')
        T((455, 790), '2  north by sea, 2800 BC', 36, RED, 'EBGaramond-BoldItalic.ttf')
        T((330, 220), '3  west on foot', 36, RED, 'EBGaramond-BoldItalic.ttf')
        T((130, 245), '4  the Eldwood, 2100 BC', 36, RED, 'EBGaramond-BoldItalic.ttf')
        title(img, ['The Long Walk', 'the elves’ roads, 3000–2100 BC'], corner='br')
        legend(img, [('solid', 'the Homeward’s walk'), ('dash', 'the same road, by sea'),
                     ('ink', 'flight from Ys-Morath'), ('hatch', 'the ice today')])
        return img
    finally:
        G = YS


def main():
    img, desert = base()
    nekhara(img.copy(), desert).save('img/gm141_plate_map_nekhara.jpg', 'JPEG', quality=90)
    print('gm141_plate_map_nekhara')
    ysmorath(img.copy()).save('img/gm140_plate_map_ysmorath.jpg', 'JPEG', quality=90)
    print('gm140_plate_map_ysmorath')
    long_walk().save('img/gm142_plate_map_long_walk.jpg', 'JPEG', quality=90)
    print('gm142_plate_map_long_walk')


if __name__ == '__main__':
    main()
