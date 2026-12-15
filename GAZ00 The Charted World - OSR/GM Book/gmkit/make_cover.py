"""Build the GM's Book cover (cover.jpg) as Hesper's ledger: worn leather, gilt
tooling, brass corners and a strap, the painted map of the lands set in as a plate, and
the 21 national sigils around it, each on the side of the map where its land
lies. Everything comes from the book's own files; rerun after changing any.
"""
import math
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

MAP = '../../../planning/archive/experimental/New World Stylized 4x.jpg'
W, H = 2550, 3300                       # 8.5 x 11 in at 300 dpi
GILT, GILT_HI, GILT_LO = (205, 163, 82), (245, 214, 140), (110, 78, 30)
SIG = 225                                # sigil diameter, px
# each sigil and where its land lies, in the map's 1098px-wide coordinates
SIGILS = [('valdren', 560, 566), ('hollows', 312, 616), ('corallis', 307, 889), ('saltmere', 636, 846),
          ('callowmere', 140, 426), ('sylvaine', 474, 433), ('tavoruk', 86, 539), ('qasirah', 862, 501),
          ('reach', 307, 291), ('umbreth', 330, 340), ('veyrecourt', 232, 124), ('torghul', 510, 165),
          ('deepcairn', 690, 336), ('fjordlands', 862, 108), ('skaldmark', 636, 44), ('aurelion', 905, 813),
          ('caelanthe', 1400, 760), ('amaret', 1400, 620), ('kesaria', -300, 470), ('kharesh', -400, 380),
          ('mistveil', 500, 1215)]
FILES = {n: f'img/gm{114 + k}_sigil_{n}.png' for k, n in enumerate(
    ['valdren', 'hollows', 'corallis', 'saltmere', 'callowmere', 'sylvaine', 'tavoruk', 'qasirah', 'reach',
     'umbreth', 'veyrecourt', 'torghul', 'deepcairn', 'fjordlands', 'skaldmark', 'aurelion', 'caelanthe',
     'amaret', 'kesaria', 'kharesh', 'mistveil'])}


def font(name, size):
    return ImageFont.truetype(f'fonts/{name}', size)


def field(rng, scale, shape=(H, W)):
    """Smooth noise at one scale, -1..1."""
    small = rng.standard_normal((shape[0] // scale + 2, shape[1] // scale + 2)).astype(np.float32)
    im = Image.fromarray(small).resize((shape[1], shape[0]), Image.BICUBIC)
    a = np.array(im)
    return a / (np.abs(a).max() or 1)


def leather():
    rng = np.random.default_rng(7)
    base = np.array([62, 38, 26], np.float32)
    mottle = 0.55 * field(rng, 220) + 0.3 * field(rng, 70) + 0.15 * field(rng, 18)
    grain = rng.standard_normal((H, W)).astype(np.float32)
    grain = cv2.GaussianBlur(grain, (0, 0), 1.2)
    grain /= np.abs(grain).max()
    # pebbled pores
    pores = cv2.GaussianBlur(cv2.resize((rng.random((H // 6, W // 6)) > 0.82).astype(np.float32), (W, H),
                                        interpolation=cv2.INTER_CUBIC), (0, 0), 2)
    lum = 1 + 0.22 * mottle + 0.10 * grain - 0.12 * pores
    # wear: lighter, rubbed patches near the edges and in a few scuffs
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    edge = np.minimum.reduce([xx, W - xx, yy, H - yy])
    rub = np.clip(1 - edge / 160, 0, 1) * (0.5 + 0.5 * field(rng, 40))
    lum += 0.35 * rub
    # creases
    img = np.clip(base[None, None, :] * lum[..., None], 0, 255)
    # vignette: darker toward the middle of the long edges' shadow, a little light at the centre
    cx, cy = W / 2, H / 2
    r = np.sqrt(((xx - cx) / W) ** 2 + ((yy - cy) / H) ** 2)
    img *= (1.08 - 0.35 * r)[..., None]
    out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(out)
    for k in range(9):  # a few fine scratches
        x0, y0 = rng.uniform(0, W), rng.uniform(0, H)
        a = rng.uniform(0, math.pi)
        L = rng.uniform(80, 300)
        d.line([(x0, y0), (x0 + L * math.cos(a), y0 + L * math.sin(a))], fill=(96, 66, 48), width=2)
    return out


def gilt_line(d, pts, width):
    """A tooled gilt line: dark impression, then gold, then a highlight."""
    d.line([(x + 2, y + 2) for x, y in pts], fill=(30, 18, 12), width=width + 2)
    d.line(pts, fill=GILT, width=width)
    d.line([(x - 1, y - 1) for x, y in pts], fill=GILT_HI, width=max(1, width // 3))


def gilt_rect(d, box, width):
    x0, y0, x1, y1 = box
    gilt_line(d, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], width)


def gilt_text(img, xy, text, f, anchor='mm'):
    """Stamped gilt lettering: a pressed shadow, the gold, a lit upper edge."""
    for off, col in (((4, 5), (24, 14, 10)), ((0, 0), GILT_LO)):
        ImageDraw.Draw(img).text((xy[0] + off[0], xy[1] + off[1]), text, font=f, fill=col, anchor=anchor)
    mask = Image.new('L', img.size, 0)
    ImageDraw.Draw(mask).text((xy[0] - 2, xy[1] - 2), text, font=f, fill=255, anchor=anchor)
    bbox = mask.getbbox()
    grad = Image.new('RGB', img.size, GILT)
    if bbox:
        g = np.zeros((bbox[3] - bbox[1], 1, 3), np.float32)
        t = np.linspace(0, 1, g.shape[0])[:, None]
        g[:, 0, :] = np.array(GILT_HI) * (1 - t) + np.array(GILT) * t
        grad.paste(Image.fromarray(np.repeat(g, bbox[2] - bbox[0], 1).astype(np.uint8)), bbox[:2])
    img.paste(grad, (0, 0), mask)


def brass_corner(img, corner, size=330):
    """A brass corner guard with three rivets."""
    tile = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(tile)
    poly = [(0, 0), (size, 0), (size * 0.62, size * 0.18), (size * 0.18, size * 0.18), (size * 0.18, size * 0.62), (0, size)]
    sh = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(sh).polygon([(x + 8, y + 10) for x, y in poly], fill=(0, 0, 0, 150))
    sh = sh.filter(ImageFilter.GaussianBlur(8))
    tile.alpha_composite(sh)
    m = Image.new('L', (size, size), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    t = np.clip((xx + yy) / (1.2 * size), 0, 1)
    col = np.array([238, 200, 120]) * (1 - t)[..., None] + np.array([120, 82, 34]) * t[..., None]
    rng = np.random.default_rng(3)
    col *= (1 + 0.06 * rng.standard_normal((size, size)))[..., None]
    metal = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).convert('RGBA')
    tile.paste(metal, (0, 0), m)
    d = ImageDraw.Draw(tile)
    d.line(poly + [poly[0]], fill=(80, 52, 20, 255), width=3)
    for (x, y) in ((size * 0.09, size * 0.09), (size * 0.5, size * 0.08), (size * 0.08, size * 0.5)):
        d.ellipse((x - 14, y - 14, x + 14, y + 14), fill=(90, 60, 25, 255))
        d.ellipse((x - 11, y - 12, x + 9, y + 8), fill=(250, 220, 150, 255))
    if corner in ('tr', 'br'):
        tile = tile.transpose(Image.FLIP_LEFT_RIGHT)
    if corner in ('bl', 'br'):
        tile = tile.transpose(Image.FLIP_TOP_BOTTOM)
    x = 0 if corner[1] == 'l' else W - size
    y = 0 if corner[0] == 't' else H - size
    img.paste(tile, (x, y), tile)


def strap(img, cy0=H // 2):
    """A leather strap over the right edge, fastened with a brass stud."""
    y0, y1 = cy0 - 100, cy0 + 100
    x0 = W - 225
    sh = Image.new('RGBA', img.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x0 + 10, y0 + 14, W + 40, y1 + 14), 60, fill=(0, 0, 0, 160))
    img.paste(Image.alpha_composite(img.convert('RGBA'), sh.filter(ImageFilter.GaussianBlur(10))).convert('RGB'))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x0, y0, W + 40, y1), 60, fill=(48, 29, 20), outline=(28, 16, 11), width=4)
    d.rounded_rectangle((x0 + 22, y0 + 22, W + 40, y1 - 22), 44, outline=(92, 62, 42), width=3)
    cx, cy = x0 + 88, cy0
    d.ellipse((cx - 52, cy - 52, cx + 52, cy + 52), fill=(90, 60, 25))
    d.ellipse((cx - 46, cy - 48, cx + 42, cy + 40), fill=(212, 172, 96))
    d.ellipse((cx - 28, cy - 32, cx + 10, cy + 4), fill=(250, 222, 156))


def burned(mp):
    """The painted map burned into a panel of tan leather: its ink lines and
    lettering as dark scorch, its fills as a pale scorched shading, no color."""
    h, w = mp.height, mp.width
    rng = np.random.default_rng(11)
    # the tan leather, mottled like a hide
    mott = 0.5 * field(rng, 160, (h, w)) + 0.3 * field(rng, 45, (h, w)) + 0.2 * field(rng, 12, (h, w))
    grain = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), 1.0)
    grain /= np.abs(grain).max()
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.sqrt(((xx - w / 2) / w) ** 2 + ((yy - h / 2) / h) ** 2)
    lum = 1 + 0.16 * mott + 0.05 * grain - 0.55 * np.clip(r - 0.28, 0, 1)   # darker toward its edges
    tan = np.array([186, 116, 62], np.float32)[None, None, :] * lum[..., None]
    # the burn: ink lines from the map's local darkness, plus a light wash of its tones
    g = np.array(mp.convert('L'), np.float32) / 255
    local = cv2.GaussianBlur(g, (0, 0), 6)
    ink = np.clip((local - g) * 4.0, 0, 1)                     # lines and letters, darker than around them
    ink = np.maximum(ink, np.clip((0.33 - g) * 3.5, 0, 1))      # solid dark strokes
    wash = np.clip(1 - cv2.GaussianBlur(g, (0, 0), 2.5), 0, 1) ** 1.4
    c = np.array(mp, np.float32)
    sea = ((c[..., 2] > c[..., 0] + 18) & (c[..., 2] >= c[..., 1] - 10)).astype(np.float32)
    sea = cv2.GaussianBlur(cv2.morphologyEx(sea, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)), (0, 0), 3)
    burn = np.clip(0.95 * ink + 0.42 * wash + 0.16 * sea, 0, 1)   # the sea a shade darker than the land
    scorch = cv2.GaussianBlur(burn, (0, 0), 2.2)                # a soft scorched halo round each line
    burn = np.clip(np.maximum(burn, 0.55 * scorch), 0, 1)
    dark = np.array([52, 26, 14], np.float32)[None, None, :]
    out = tan * (1 - burn[..., None]) + dark * burn[..., None]
    # pressed in: light catches the lower-right lip of each burned line
    gy, gx = np.gradient(cv2.GaussianBlur(burn, (0, 0), 1.2))
    out *= (1 + 0.9 * (gx + gy))[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def main():
    img = leather()
    d = ImageDraw.Draw(img)
    # the tooled borders
    gilt_rect(d, (120, 120, W - 120, H - 120), 8)
    gilt_rect(d, (150, 150, W - 150, H - 150), 3)
    for x in range(190, W - 180, 34):  # a dotted fillet inside
        for y in (178, H - 178):
            d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=GILT)
    # the map plate: the painted map of the lands (planning/archive/experimental)
    mp = Image.open(MAP).convert('RGB')
    mw = 1640
    mh = round(mw * mp.height / mp.width)
    gap = 34 + 44 + SIG / 2                   # plate edge to a sigil's centre
    mx, my = (W - mw) // 2, round((650 + 2810) / 2 - mh / 2)
    sh = Image.new('L', img.size, 0)
    ImageDraw.Draw(sh).rectangle((mx - 30, my - 20, mx + mw + 50, my + mh + 60), fill=200)
    img.paste((14, 8, 6), (0, 0), sh.filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(img)
    d.rectangle((mx - 40, my - 40, mx + mw + 40, my + mh + 40), fill=(36, 22, 16))
    plate = mp.resize((mw, mh), Image.LANCZOS)
    img.paste(plate if '--color' in sys.argv else burned(plate), (mx, my))   # --color: the painted map as it is
    gilt_rect(d, (mx - 8, my - 8, mx + mw + 8, my + mh + 8), 6)
    gilt_rect(d, (mx - 34, my - 34, mx + mw + 34, my + mh + 34), 3)
    # the sigils, round the plate: 8 above, 8 below, 3 on the left, 2 on the right
    # with the strap in the third right-hand place; each on its land's side
    x0, x1, y0, y1 = mx - gap, mx + mw + gap, my - gap, my + mh + gap
    slots = [(x0 + (x1 - x0) * k / 7, y0) for k in range(8)]
    right = [y0 + (y1 - y0) * k / 4 for k in (1, 2, 3)]
    slots += [(x1, right[0]), (x1, right[2])]
    strap_y = right[1]
    slots += [(x0 + (x1 - x0) * k / 7, y1) for k in range(7, -1, -1)]
    slots += [(x0, y0 + (y1 - y0) * k / 4) for k in (3, 2, 1)]
    cx, cy = 560, 600
    ang = lambda x, y: (math.atan2(x - cx, -(y - cy)) + 2 * math.pi) % (2 * math.pi)
    sang = lambda p: (math.atan2(p[0] - W / 2, -(p[1] - (y0 + y1) / 2)) + 2 * math.pi) % (2 * math.pi)
    start = min(range(len(slots)), key=lambda k: sang(slots[k]))
    slots = slots[start:] + slots[:start]          # clockwise from straight up
    order = sorted(SIGILS, key=lambda s: ang(s[1], s[2]))
    for (name, _, _), (x, y) in zip(order, slots):
        s = Image.open(FILES[name]).convert('RGBA').resize((SIG, SIG), Image.LANCZOS)
        shadow = Image.new('RGBA', (SIG + 60, SIG + 60), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).ellipse((36, 40, SIG + 36, SIG + 40), fill=(0, 0, 0, 170))
        shadow = shadow.filter(ImageFilter.GaussianBlur(9))
        img.paste(shadow, (int(x - SIG / 2 - 30), int(y - SIG / 2 - 30)), shadow)
        d = ImageDraw.Draw(img)
        d.ellipse((x - SIG / 2 - 9, y - SIG / 2 - 9, x + SIG / 2 + 9, y + SIG / 2 + 9), fill=GILT_LO, outline=GILT, width=5)
        img.paste(s, (int(x - SIG / 2), int(y - SIG / 2)), s)
    # lettering
    gilt_text(img, (W / 2, 380), 'The Charted World', font('UncialAntiqua-Regular.ttf', 205))
    # the book's name on an oxblood label, gilt-ruled, so it reads at thumbnail size
    lf = font('UncialAntiqua-Regular.ttf', 128)
    tw = ImageDraw.Draw(img).textlength('Game Master’s Book', font=lf)
    lb = (round(W / 2 - tw / 2 - 90), 522, round(W / 2 + tw / 2 + 90), 707)
    grain = img.crop(lb).convert('L').filter(ImageFilter.GaussianBlur(1))
    g = np.asarray(grain, np.float32) / 255.0
    g = 0.75 + 0.5 * (g - g.mean())                  # keep the leather's grain, in red
    red = np.clip(np.array((112, 26, 22), np.float32) * g[..., None] * 1.0, 0, 255).astype(np.uint8)
    sh = Image.new('L', img.size, 0)
    ImageDraw.Draw(sh).rectangle((lb[0] + 6, lb[1] + 10, lb[2] + 12, lb[3] + 16), fill=190)
    img.paste((14, 8, 6), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)))
    img.paste(Image.fromarray(red), lb[:2])
    d = ImageDraw.Draw(img)
    gilt_rect(d, lb, 5)
    gilt_rect(d, (lb[0] + 16, lb[1] + 16, lb[2] - 16, lb[3] - 16), 2)
    gilt_text(img, (W / 2, (lb[1] + lb[3]) / 2 + 4), 'Game Master’s Book', lf)
    gilt_text(img, (W / 2, 2900), 'A Ledger of the Charted World', font('UncialAntiqua-Regular.ttf', 68))
    gilt_text(img, (W / 2, 2982), 'The world beyond the world, its ages, lands, relics, mysteries and secrets, in the year 1000 AC.',
              font('EBGaramond-Italic.ttf', 44))
    gilt_text(img, (W / 2, 3054), 'Rules: Old School Renaissance compatible', font('EBGaramond-Italic.ttf', 36))
    for c in ('tl', 'tr', 'bl', 'br'):
        brass_corner(img, c)
    strap(img, strap_y)
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    out = args[0] if args else 'cover.jpg'
    img.save(out, quality=92)
    print(out, img.size)


if __name__ == '__main__':
    main()
