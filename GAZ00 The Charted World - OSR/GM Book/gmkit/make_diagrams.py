"""Draw the GM's Book diagrams (NEXT_STEPS 16.7) as full-page plates, in the
history maps' house style: ink on cream, red accents, Uncial titles.

  gm144_plate_shape_of_the_world.png   the cosmology, after The Binding
  gm145_diagram_god.png                how a god lives and dies (a column figure)
  gm146_plate_pale_lords_kin.png       the peoples descended from Ys-Morath
  gm160_plate_mysteries_web.png        how the five mysteries connect, opening Part V
  gm161_plate_mysteries_choices.png    what canon settles in each, and what the referee chooses

Every fact is the book's own (Part I and II truth boxes, the unified
timeline). Rerun after changing any; output goes to img/.
"""
import math, re
from PIL import Image, ImageDraw, ImageFont

INK, PAPER, RED = (28, 23, 18), (251, 246, 234), (139, 26, 26)
BAND, RULE, FAINT = (241, 232, 212), (217, 201, 173), (120, 104, 86)
DARK = (46, 38, 31)


def font(name, size):
    return ImageFont.truetype(f'fonts/{name}', size)


UNC = lambda s: font('UncialAntiqua-Regular.ttf', s)
BOLD = lambda s: font('EBGaramond-Bold.ttf', s)
REG = lambda s: font('EBGaramond-Regular.ttf', s)
ITAL = lambda s: font('EBGaramond-Italic.ttf', s)
BIT = lambda s: font('EBGaramond-BoldItalic.ttf', s)


def wrap(d, text, f, width):
    """Split text into lines no wider than width."""
    lines = []
    for para in text.split('\n'):
        cur = ''
        for w in [w for w in para.split(' ') if w]:   # a no-break space holds
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) <= width:
                cur = t
            else:
                lines.append(cur)
                cur = w
        lines.append(cur)
    return lines


def para(d, xy, text, f, width, fill=INK, align='l', gap=1.18):
    """Wrapped text from its top edge; returns the y below it."""
    x, y = xy
    for line in wrap(d, text, f, width):
        lx = x if align == 'l' else (x + (width - d.textlength(line, font=f)) / 2 if align == 'c' else x + width - d.textlength(line, font=f))
        d.text((lx, y), line, font=f, fill=fill)
        y += f.size * gap
    return y


def box(d, b, fill=BAND, outline=INK, width=3, r=10):
    d.rounded_rectangle(b, r, fill=fill, outline=outline, width=width)


def arrow(d, p0, p1, color=INK, width=6, head=26, dash=0):
    x0, y0 = p0
    x1, y1 = p1
    L = math.dist(p0, p1)
    ux, uy = (x1 - x0) / L, (y1 - y0) / L
    end = (x1 - ux * head * 0.8, y1 - uy * head * 0.8)
    if dash:
        n = int(L / dash)
        for k in range(0, n, 2):
            a = (x0 + ux * dash * k, y0 + uy * dash * k)
            b = (x0 + ux * min(dash * (k + 1), L - head), y0 + uy * min(dash * (k + 1), L - head))
            d.line([a, b], fill=color, width=width)
    else:
        d.line([p0, end], fill=color, width=width)
    px, py = -uy, ux
    d.polygon([(x1, y1), (x1 - ux * head + px * head * 0.55, y1 - uy * head + py * head * 0.55),
               (x1 - ux * head - px * head * 0.55, y1 - uy * head - py * head * 0.55)], fill=color)


def heading(d, W, title, sub):
    d.text((W / 2, 70), title, font=UNC(96), fill=RED, anchor='mt')
    d.text((W / 2, 190), sub, font=ITAL(46), fill=INK, anchor='mt')
    d.line([(W / 2 - 420, 262), (W / 2 + 420, 262)], fill=RED, width=3)


def elder_sign(d, cx, cy, r, color=INK, width=5, broken=False):
    """The seal on a prison: a ring with a five-branched mark inside."""
    if broken:
        for a0 in range(0, 360, 40):
            d.arc((cx - r, cy - r, cx + r, cy + r), a0, a0 + 22, fill=color, width=width)
        return
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=color, width=width)
    for k in range(5):
        a = math.radians(-90 + 72 * k)
        x, y = cx + 0.78 * r * math.cos(a), cy + 0.78 * r * math.sin(a)
        d.line([(cx, cy), (x, y)], fill=color, width=width)
        for s in (-1, 1):
            b = a + s * 0.6
            d.line([(cx + 0.45 * r * math.cos(a), cy + 0.45 * r * math.sin(a)),
                    (cx + 0.45 * r * math.cos(a) + 0.28 * r * math.cos(b), cy + 0.45 * r * math.sin(a) + 0.28 * r * math.sin(b))],
                   fill=color, width=max(2, width - 2))


# --- 1. The shape of the world ------------------------------------------------

def shape_of_the_world():
    W, H = 2200, 2820
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    heading(d, W, 'The Shape of the World', 'from the Maker above to the Unmade below')
    L, R = 110, W - 110

    # the Maker: a silent sun, drawn in dashes
    cy = 420
    for a in range(0, 360, 12):
        r0, r1 = 92, 150
        t = math.radians(a)
        d.line([(W / 2 + r0 * math.cos(t), cy + r0 * math.sin(t)), (W / 2 + r1 * math.cos(t), cy + r1 * math.sin(t))], fill=FAINT, width=4)
    for a0 in range(0, 360, 20):
        d.arc((W / 2 - 78, cy - 78, W / 2 + 78, cy + 78), a0, a0 + 11, fill=INK, width=5)
    d.text((W / 2 - 230, cy), 'THE MAKER', font=UNC(64), fill=INK, anchor='rm')
    para(d, (W / 2 + 200, cy - 92), 'Raised the world and set its first peoples on it, about 6000 BC; then fell silent. Gone, asleep or dead: not even the gods know.',
         ITAL(38), 660)

    # the gods
    gy0, gy1 = 610, 1150
    box(d, (L, gy0, R - 520, gy1), fill=BAND, outline=RED, width=5, r=16)
    d.text((L + 40, gy0 + 28), 'THE GODS', font=UNC(60), fill=RED)
    d.text((L + 440, gy0 + 46), 'born of prayer in the terror of 3000 BC', font=ITAL(40), fill=INK)
    chips = ['the Greek gods', 'the Norse gods', 'the Celtic gods', 'Amaret’s gods', 'the Eternal Sky',
             'the Oasis Cities', 'Law and Chaos', 'the akua of the isles', 'the southern gods',
             'the elven gods', 'the dwarven gods', 'the humanoid gods']
    cw, ch = 330, 92
    for k, c in enumerate(chips):
        x = L + 40 + (k % 4) * (cw + 20)
        y = gy0 + 140 + (k // 4) * (ch + 26)
        box(d, (x, y, x + cw, y + ch), fill=PAPER, outline=INK, width=2, r=8)
        d.text((x + cw / 2, y + ch / 2), c, font=BOLD(34), fill=INK, anchor='mm')
    d.text(((L + R - 520) / 2, gy1 - 46), 'each people’s own: none older than its first worshippers', font=ITAL(36), fill=FAINT, anchor='mm')
    # the dragon gods, apart
    dx0 = R - 470
    box(d, (dx0, gy0 + 60, R, gy1 - 60), fill=PAPER, outline=RED, width=4, r=16)
    d.text(((dx0 + R) / 2, gy0 + 110), 'THE DRAGON GODS', font=UNC(38), fill=RED, anchor='mm')
    d.text(((dx0 + R) / 2, gy0 + 180), 'Orvathen • Kethrazar', font=BOLD(42), fill=INK, anchor='mm')
    para(d, (dx0 + 34, gy0 + 240), 'Born of dragonkind’s own prayers, in no people’s pantheon. Enemies since the war; both remember Ys-Morath.',
         ITAL(34), 400, align='c')

    # prayer up, power down
    my0 = 1420
    ax = (L + R - 520) / 2
    arrow(d, (ax - 210, my0 - 40), (ax - 210, gy1 + 16), color=RED, width=8, head=34)
    d.text((ax - 240, (gy1 + my0) / 2 - 30), 'prayer', font=BIT(44), fill=RED, anchor='rm')
    d.text((ax - 240, (gy1 + my0) / 2 + 22), 'a god’s life and strength', font=ITAL(34), fill=INK, anchor='rm')
    arrow(d, (ax + 210, gy1 + 16), (ax + 210, my0 - 40), color=INK, width=8, head=34)
    d.text((ax + 240, (gy1 + my0) / 2 - 30), 'power', font=BIT(44), fill=INK, anchor='lm')
    d.text((ax + 240, (gy1 + my0) / 2 + 22), 'spells, where it is honored', font=ITAL(34), fill=INK, anchor='lm')

    # spirits, between gods and mortals at the side
    sx0, sy0 = R - 470, 1200
    box(d, (sx0, sy0, R, sy0 + 372), fill=PAPER, outline=INK, width=3, r=16)
    d.text(((sx0 + R) / 2, sy0 + 46), 'SPIRITS', font=UNC(46), fill=INK, anchor='mm')
    para(d, (sx0 + 25, sy0 + 88), 'Of springs, passes, reefs, hearths and the family dead; born of prayers too small to raise a god. Bargained with, not worshipped. Above them, the Thirteen of Every Kind.',
         ITAL(30), 420, align='c')

    # mortals: the world's surface
    d.line([(L - 40, my0 + 160), (R + 40, my0 + 160)], fill=INK, width=6)
    box(d, (L, my0, R - 520, my0 + 130), fill=BAND, outline=INK, width=3, r=12)
    d.text((L + 40, my0 + 65), 'MORTALS', font=UNC(56), fill=INK, anchor='lm')
    d.text((L + 420, my0 + 42), 'every people of the world, and the priests among them;', font=ITAL(36), fill=INK, anchor='lm')
    d.text((L + 420, my0 + 90), 'and walking free among them, the Messenger (Nyarlathotep)', font=BIT(34), fill=RED, anchor='lm')

    # the land of the dead
    ly0 = my0 + 220
    box(d, (L, ly0, L + 760, ly0 + 300), fill=PAPER, outline=INK, width=3, r=16)
    d.text((L + 380, ly0 + 46), 'THE LAND OF THE DEAD', font=UNC(44), fill=INK, anchor='mm')
    para(d, (L + 34, ly0 + 92), 'One land, many lords: the Council of the Dead (Hades, Osiris, Hel and their peers). The dead go to the gods they followed. The Collector carries out its decrees.',
         ITAL(31), 692, align='c')
    arrow(d, (L + 860, my0 + 134), (L + 770, ly0 + 120), color=INK, width=5, head=22, dash=14)
    d.text((L + 880, ly0 + 70), 'the dead', font=ITAL(32), fill=INK)

    # the watch, down through the ground
    wx = L + 1150
    arrow(d, (wx, my0 + 134), (wx, ly0 + 330), color=INK, width=5, head=24, dash=16)
    para(d, (wx + 26, ly0 + 40), 'the watch: temples that guard the prisons, most without knowing why: the kahuna, the druids of Valdren, the dwarves of Deepcairn',
         ITAL(30), 520)

    # under the world: the Unmade
    uy0 = ly0 + 370
    d.rectangle((0, uy0, W, H), fill=DARK)
    for k in range(0, W, 40):   # strata
        d.line([(k, uy0 + 18 + (k * 7) % 23), (k + 30, uy0 + 18 + (k * 7) % 23)], fill=(70, 60, 50), width=3)
    d.text((L, uy0 + 50), 'THE UNMADE', font=UNC(62), fill=(230, 190, 120))
    para(d, (L, uy0 + 140), 'Older than any god, and never made. Bound in 3000 BC under the Elder Signs; the Binding is weakening.',
         ITAL(38), R - L, fill=(235, 222, 198))
    prisons = [('the drowned one', 'Cthulhu', 'beneath the Sea of Ashmaw', False),
               ('the Black Goat', 'Shub-Niggurath', 'beneath the Shattered Reach', True),
               ('the King', 'Hastur', 'cast out beyond the stars', False),
               ('the Living Flame', 'Cthuga', 'sealed in elemental fire', False),
               ('the gate', 'Yog-Sothoth', 'the gate shut', False)]
    pw = (R - L - 4 * 30) / 5
    py = uy0 + 290
    for k, (folk, name, where, lost) in enumerate(prisons):
        x = L + k * (pw + 30)
        d.rounded_rectangle((x, py, x + pw, py + 330), 14, fill=(36, 29, 23), outline=(150, 120, 80) if not lost else (210, 60, 50), width=4)
        elder_sign(d, x + pw / 2, py, 44, color=(225, 185, 110) if not lost else (215, 60, 50), broken=lost)
        d.text((x + pw / 2, py + 96), folk, font=BOLD(36), fill=(240, 228, 205), anchor='mm')
        d.text((x + pw / 2, py + 142), name, font=ITAL(32), fill=(200, 180, 150), anchor='mm')
        para(d, (x + 16, py + 182), where, ITAL(30), pw - 32, fill=(220, 205, 180), align='c')
        if lost:
            para(d, (x + 16, py + 262), 'its seal dug up and lost, 1700 BC', BIT(28), pw - 32, fill=(232, 90, 72), align='c')
    fy = py + 380
    d.text((L, fy), 'Never bound:', font=BOLD(36), fill=(230, 190, 120))
    d.text((L + 230, fy), 'the wind that walks (Ithaqua), which never slept and keeps the frozen north;', font=ITAL(34), fill=(235, 222, 198))
    d.text((L + 230, fy + 46), 'the Center of All Things (Azathoth), which never rises at all.', font=ITAL(34), fill=(235, 222, 198))
    return im


# --- 2. How a god lives and dies ---------------------------------------------

def god_cycle():
    """Drawn for a column 3.3in wide: lettering no smaller than about 8pt there."""
    W, H = 1000, 1330
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.text((W / 2, 8), 'How a God Lives and Dies', font=UNC(54), fill=RED, anchor='mt')
    cx, bw = 425, 790
    def node(y, title, sub, h=112, color=INK, fill=BAND):
        box(d, (cx - bw / 2, y, cx + bw / 2, y + h), fill=fill, outline=color, width=4, r=14)
        d.text((cx, y + 36), title, font=BOLD(44), fill=color, anchor='mm')
        if sub:
            d.text((cx, y + 82), sub, font=ITAL(36), fill=INK, anchor='mm')
        return y + h
    def down(y):
        arrow(d, (cx, y + 4), (cx, y + 52), width=6, head=24)
        return y + 56
    y = node(86, 'Prayer', 'a people cries out for help', fill=PAPER)
    y = node(down(y), 'A god is born', 'shaped by their fears and hopes')
    sy = down(y)
    box(d, (cx - bw / 2, sy, cx + bw / 2, sy + 470), fill=BAND, outline=RED, width=5, r=14)
    d.text((cx, sy + 40), 'As strong as its worship', font=BOLD(44), fill=RED, anchor='mm')
    tiers = [('most people honor it:', 'every spell', 1.0),
             ('a temple or a community:', 'every spell near a temple, up to 3rd level elsewhere', 0.62),
             ('no one honors it:', '1st and 2nd level only', 0.28)]
    ty = sy + 84
    for name, rule, frac in tiers:
        x0 = cx - bw / 2 + 24
        d.rectangle((x0, ty + 8, x0 + 80 * frac, ty + 36), fill=RED)
        d.rectangle((x0, ty + 8, x0 + 80, ty + 36), outline=INK, width=2)
        d.text((x0 + 100, ty), name, font=BOLD(36), fill=INK)
        ty = para(d, (x0 + 100, ty + 42), rule, ITAL(36), bw - 150, gap=1.1) + 14
    d.text((cx, sy + 436), 'Its people move: it goes with them', font=BIT(36), fill=INK, anchor='mm')
    y = sy + 470
    fy = down(y)
    y = node(fy, 'Its people forget', 'no temples, no names: it starves')
    y = node(down(y), 'It fades and dies', 'not in battle: as a voice fades', color=RED, fill=PAPER)
    # the way back up, on the right
    rx = cx + bw / 2 + 50
    d.line([(cx + bw / 2 + 4, fy + 56), (rx, fy + 56), (rx, sy + 250)], fill=RED, width=7)
    arrow(d, (rx, sy + 250), (cx + bw / 2 + 8, sy + 250), color=RED, width=7, head=26)
    lab = Image.new('RGBA', (560, 70), (0, 0, 0, 0))
    ImageDraw.Draw(lab).text((280, 35), 'worship spreads again: it rises', font=BIT(36), fill=RED, anchor='mm')
    lab = lab.rotate(90, expand=True)
    im.paste(lab, (int(rx + 8), int((sy + 250 + fy + 56) / 2 - 280)), lab)
    return im


# --- 3. The children of Ys-Morath --------------------------------------------

def pale_lords_kin():
    W, H = 2200, 3100
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    heading(d, W, 'The Children of Ys-Morath', 'the Pale Lords\u2019 kin, their slaves and what they bred')
    bw = 330
    # x is the box's centre; the second number is its row (0 = the root). Every parent
    # sits over the middle of its children.
    N = {  # key: (x, row, title, note, style)
        'root': (1065, 0, 'the elder race', 'the first elves, set on the world by the Maker, about 6000 BC', 'root'),
        'ysari': (560, 1, 'THE YSARI', 'elves who remade themselves by sorcery: the Pale Lords of Ys-Morath, 4000\u20133000 BC; asleep under the ice', 'red'),
        'elves': (1570, 1, 'THE ELVES', 'who stayed themselves; Ilvarethi, \u201cthe elder-blooded\u201d', 'red'),
        'beast': (205, 2, 'the beastmen', 'bred by sorcery from the Black Goat\u2019s dreams, 4500 BC; they never breed\u00a0true', ''),
        'thralls': (560, 2, 'human thralls', 'the empire\u2019s slaves', ''),
        'caste': (915, 2, 'the sorcerer caste', 'human servants taught Cthuga\u2019s fire', ''),
        'running': (205, 3, 'the Running', 'fled to the Rimewastes, 3200 BC', ''),
        'grakmur': (205, 4, 'Grakmur', 'came down to the empty fringes, 2400 BC', ''),
        'humanoids': (205, 5, 'orcs, goblins, ogres, giants, trolls', 'by 2000 BC: the Black Goat\u2019s taint, not time, made them many', 'today'),
        'gnolls': (205, 6, 'gnolls', 'Black Moon trolls remade in Nekhara, 1050 BC', 'today'),
        'north': (560, 3, 'the northern peoples', 'scattered when the empire fell, 3000 BC', 'today'),
        'farnorth': (915, 3, 'the far north', 'withdrew to the ice\u2019s edge, 3000 BC', ''),
        'morathine': (915, 4, 'the Morathine', 'came south to Veyrecourt, 395 AC', 'today'),
        'colony': (1310, 2, 'the colony in Ys-Morath', 'fled south to the future Shattered Reach, 3000 BC', ''),
        'south': (1830, 2, 'the southern elves', 'from 5000 BC; their land frozen in 3000 BC', ''),
        'pyrrhenna': (1830, 3, 'Pyrrhenna', 'the survivors gather, 2800 BC', ''),
        'homeward': (1645, 4, 'Thalorien\u2019s Homeward', 'the long walk north and west', ''),
        'stayed': (2015, 4, 'those who stayed', 'keeping the Ysari arts', ''),
        'veyre': (1275, 5, 'the Veyrecourt elves', 'settled its frozen valleys, 2200 BC', ''),
        'clans': (1645, 5, 'the old clans', 'Ventrel and Vasquel, on the coast from 2100 BC; now Saltmere\u2019s', 'today'),
        'eldwood': (2015, 5, 'the Eldwood', 'reached in 2100 BC', ''),
        'under': (1275, 6, 'the underground elves', 'fled below after the fire, 1700 BC', ''),
        'sylvaine': (2015, 6, 'Sylvaine', 'settled from the Eldwood, 800 BC', 'today'),
        'shadow': (1275, 7, 'the shadow elves', 'named so in Starhollow, 1104 BC', 'today'),
    }
    for k, v in N.items():   # keep a date and its era on one line
        N[k] = v[:3] + (re.sub(r' (BC|AC)\b', '\u00a0\\1', v[3]),) + v[4:]
    E = [('root', 'ysari', 'bred'), ('root', 'elves', 'blood'),
         ('ysari', 'beast', 'bred'), ('ysari', 'thralls', 'ruled'), ('ysari', 'caste', 'ruled'),
         ('beast', 'running', 'blood'), ('running', 'grakmur', 'blood'), ('grakmur', 'humanoids', 'blood'),
         ('humanoids', 'gnolls', 'bred'), ('thralls', 'north', 'blood'), ('caste', 'farnorth', 'blood'),
         ('farnorth', 'morathine', 'blood'), ('elves', 'colony', 'blood'), ('elves', 'south', 'blood'),
         ('south', 'pyrrhenna', 'blood'), ('pyrrhenna', 'stayed', 'blood'), ('pyrrhenna', 'homeward', 'blood'),
         ('homeward', 'veyre', 'blood'), ('homeward', 'clans', 'blood'), ('homeward', 'eldwood', 'blood'),
         ('veyre', 'under', 'blood'), ('under', 'shadow', 'blood'), ('eldwood', 'sylvaine', 'blood')]
    tf, nf = BOLD(34), ITAL(28)
    sizes = {}
    for k, (x, y, t, note, st) in N.items():
        w = bw + (60 if st in ('red', 'root') else 0)
        tl = wrap(d, t, UNC(40) if st in ('red', 'root') else tf, w - 30)
        nl = wrap(d, note, nf, w - 30)
        h = 26 + len(tl) * 42 + len(nl) * 32 + 18
        sizes[k] = (w, h)
    # every box in a row is as tall as the row's tallest; rows spread evenly down the page
    nrows = 1 + max(v[1] for v in N.values())
    rowh = [max(sizes[k][1] for k in N if N[k][1] == r) for r in range(nrows)]
    y0, y1 = 300, H - 60
    gap = (y1 - y0 - sum(rowh)) / (nrows - 1)
    rowtop = [y0 + sum(rowh[:r]) + r * gap for r in range(nrows)]
    for k in N:
        sizes[k] = (sizes[k][0], rowh[N[k][1]])
    top = {k: rowtop[N[k][1]] for k in N}
    def dashed(p, q, col, step):
        L = math.dist(p, q)
        if L == 0:
            return
        n = max(1, int(L / step))
        for i in range(0, n, 2):
            t0, t1 = i / n, min((i + 1) / n, 1)
            d.line([(p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0),
                    (p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1)], fill=col, width=5)
    kids = {}
    for a, b, kind in E:
        kids.setdefault(a, []).append((b, kind))
    for a, lst in kids.items():  # one level crossbar per parent, edges under the boxes
        pb = top[a] + sizes[a][1]
        ct = min(top[b] for b, _ in lst)
        bus = (pb + ct) / 2
        kinds = sorted({k for _, k in lst})
        for b, kind in lst:
            col = RED if kind == 'bred' else INK
            x0, x1 = N[a][0], N[b][0]
            if len(kinds) > 1 and a == 'root':      # two stems side by side out of the bottom
                x0 += -28 if kind == 'bred' else 28
                pts = [(x0, pb), (x0, bus), (x1, bus), (x1, top[b])]
            elif len(kinds) > 1 and kind == 'bred':   # out of the side, across, then down
                side = -1 if x1 < x0 else 1
                sx, sy = x0 + side * sizes[a][0] / 2, top[a] + sizes[a][1] / 2
                pts = [(sx, sy), (x1, sy), (x1, top[b])]
            else:
                pts = [(x0, pb), (x0, bus), (x1, bus), (x1, top[b])]
            for p, q in zip(pts, pts[1:]):
                if kind == 'blood':
                    d.line([p, q], fill=col, width=5)
                else:
                    dashed(p, q, col, 22 if kind == 'bred' else 10)
    for k, (x, y, t, note, st) in N.items():
        w, h = sizes[k]
        y = top[k] + h / 2
        b = (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
        f = UNC(40) if st in ('red', 'root') else tf
        th = len(wrap(d, t, f, w - 30)) * 42 + len(wrap(d, note, nf, w - 30)) * 32 + 4
        if st == 'root':
            box(d, b, fill=BAND, outline=INK, width=4, r=16)
        elif st == 'red':
            box(d, b, fill=BAND, outline=RED, width=5, r=16)
        elif st == 'today':
            box(d, b, fill=PAPER, outline=RED, width=4, r=12)
        else:
            box(d, b, fill=PAPER, outline=INK, width=2, r=12)
        yy = y - th / 2 - 4
        for line in wrap(d, t, f, w - 30):
            d.text((x, yy + 21), line, font=f, fill=RED if st == 'red' else INK, anchor='mm')
            yy += 42
        para(d, (x - w / 2 + 15, yy + 4), note, nf, w - 30, align='c')
    # key, in the bottom-left corner under the gnolls, one column
    kw, kh = 560, 300
    kx, ky = 40, H - 40 - kh
    assert ky > top['gnolls'] + sizes['gnolls'][1] + 50, 'key hits the gnolls: make H taller'
    box(d, (kx, ky, kx + kw, ky + kh), fill=PAPER, outline=INK, width=3, r=12)
    d.text((kx + 30, ky + 22), 'Key', font=BOLD(38), fill=INK)
    rows = [('blood', INK, 'descent'), ('bred', RED, 'made or remade by sorcery'),
            ('ruled', INK, 'held as slaves or servants'), ('today', RED, 'a people living today')]
    for i, (kind, col, label) in enumerate(rows):
        yy = ky + 100 + i * 54
        a0, a1 = kx + 30, kx + 120
        if kind == 'blood':
            d.line([(a0, yy), (a1, yy)], fill=col, width=5)
        elif kind == 'today':
            box(d, (a0, yy - 20, a1, yy + 20), fill=PAPER, outline=RED, width=4, r=8)
        else:
            step = 22 if kind == 'bred' else 10
            for xx in range(int(a0), int(a1), 2 * step):
                d.line([(xx, yy), (min(xx + step, a1), yy)], fill=col, width=5)
        d.text((a1 + 20, yy), label, font=ITAL(34), fill=INK, anchor='lm')
    return im


# --- 4. How the mysteries meet (Part V) ----------------------------------------

MYSTERIES = {   # key: (title, question)
    'seal': ('The Missing Seal', 'Where is the Elder Sign the elves took?'),
    'weaver': ('The Black Weaver’s Master', 'Whom do Amaret’s rulers serve?'),
    'binding': ('How Long the Binding Holds', 'What fails first, and when?'),
    'noname': ('The God with No Name', 'Whom do the Maldredists pray to?'),
    'letter': ('The Letter That Never Came', 'What became of Khaemthot?'),
}


def mysteries_web():
    W, H = 2200, 2820
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    heading(d, W, 'How the Mysteries Meet', 'five questions, and the threads between them')
    P = {'seal': (520, 560), 'binding': (520, 1450), 'noname': (520, 2380),
         'weaver': (1680, 1000), 'letter': (1680, 1950)}
    bw = 640
    size = {}
    for k, (t, q) in MYSTERIES.items():
        tl = wrap(d, t, UNC(46), bw - 50)
        ql = wrap(d, q, ITAL(38), bw - 50)
        size[k] = (bw, 40 + len(tl) * 54 + 14 + len(ql) * 44 + 30)
    def bbox(k):
        (x, y), (w, h) = P[k], size[k]
        return (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    def edge_pt(k, toward):
        """Where the line from k's centre toward a point leaves k's box."""
        x0, y0, x1, y1 = bbox(k)
        cx, cy = P[k]
        dx, dy = toward[0] - cx, toward[1] - cy
        t = min((x1 - cx) / abs(dx) if dx else 1e9, (y1 - cy) / abs(dy) if dy else 1e9)
        return (cx + dx * t, cy + dy * t)
    E = [  # a, b, the thread, solid (canon) or dashed (one of the referee's answers)
        ('seal', 'binding', 'the Black Goat’s prison: its Sign is gone, and it may be the first to fail', False),
        ('binding', 'weaver', 'if the master is Nyarlathotep, the Messenger, the one Unmade who walks free', True),
        ('binding', 'noname', 'the drowned one’s cult, in the same poor isles as the Maldredists', False),
        ('weaver', 'noname', 'the Forgetting: the Black Weaver wants Nekhara’s gods forgotten, and the nameless god is one', False),
        ('weaver', 'letter', 'Queen Tiyanet, reading Khaemthot’s letters for the faceless pharaohs and the Sabuti page', False),
        ('noname', 'letter', 'the god’s name, on the stone Khaemthot found', False),
    ]
    def dashed(p, q, col, step=26, width=6):
        L = math.dist(p, q)
        n = max(1, int(L / step))
        for i in range(0, n, 2):
            t0, t1 = i / n, min((i + 1) / n, 1)
            d.line([(p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0),
                    (p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1)], fill=col, width=width)
    labels = []
    for a, b, text, dash in E:
        p, q = edge_pt(a, P[b]), edge_pt(b, P[a])
        if dash:
            dashed(p, q, RED)
        else:
            d.line([p, q], fill=RED, width=6)
        labels.append(((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, text, dash))
    for x, y, text, dash in labels:   # each thread named in a paper label over its line
        lw = 470
        f = ITAL(34) if dash else REG(34)
        lines = wrap(d, text, f, lw - 40)
        h = len(lines) * 40 + 34
        box(d, (x - lw / 2, y - h / 2, x + lw / 2, y + h / 2), fill=PAPER, outline=RULE, width=2, r=8)
        para(d, (x - lw / 2 + 20, y - h / 2 + 14), text, f, lw - 40, align='c', gap=40 / 34)
    for k, (t, q) in MYSTERIES.items():
        x0, y0, x1, y1 = bbox(k)
        box(d, (x0, y0, x1, y1), fill=BAND, outline=RED, width=5, r=16)
        y = para(d, (x0 + 25, y0 + 34), t, UNC(46), bw - 50, fill=RED, align='c', gap=54 / 46)
        para(d, (x0 + 25, y + 14), q, ITAL(38), bw - 50, align='c', gap=44 / 38)
    # top right: how to use it; bottom left: the key
    para(d, (1260, 440), 'Every thread is a way in. Players who pull on one mystery find the next one tied to it, wherever the campaign began.',
         ITAL(40), 780, fill=INK)
    kx, ky, kw, kh = 1400, 2420, 520, 220
    box(d, (kx, ky, kx + kw, ky + kh), fill=PAPER, outline=INK, width=3, r=12)
    d.text((kx + 30, ky + 22), 'Key', font=BOLD(38), fill=INK)
    d.line([(kx + 30, ky + 110), (kx + 130, ky + 110)], fill=RED, width=6)
    d.text((kx + 150, ky + 110), 'always true', font=ITAL(34), fill=INK, anchor='lm')
    dashed((kx + 30, ky + 170), (kx + 130, ky + 170), RED)
    d.text((kx + 150, ky + 170), 'true if you choose it', font=ITAL(34), fill=INK, anchor='lm')
    return im


def mysteries_choices():
    W, H = 2200, 2820
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    heading(d, W, 'What Is Fixed, and What Is Yours', 'the five mysteries: what canon settles, and what the referee chooses')
    R = {
        'seal': ('In 1700 BC the elves of Veyrecourt dug up the Elder Sign over the Black Goat’s prison, and the ground opened under the Shattered Reach.',
                 ['In a Veyrecourt vault. The warm stone was the true Sign, and a wizard-prince bought it in 997 knowing what it was.',
                  'In the lich’s tower. Ulzhai-Khan has kept it for centuries; the warm stone was a fake.'],
                 'Whether a recovered Sign can be set back, and by whom.'),
        'weaver': ('Amaret’s pharaoh serves it. Queen Tiyanet is Set’s centuries-old daughter, a vampire and giant spider in human form.',
                   ['Set, truly, fed by a pharaoh.', 'Nyarlathotep, wearing Set’s face.',
                    'Both: Set is the mask the Messenger wears, by consent.'],
                   'Whether the queen knows whom she prays to.'),
        'binding': ('In 1000 AC the Binding is weakening, as the cults’ rites fray it.',
                    ['The Black Goat’s prison first, with the orc war of the Reach, around 1020 AC.',
                     'The drowned city first, when the stars are right.',
                     'Slowly, everywhere: no prison breaks in this generation.'],
                    ''),
        'noname': ('The god is Ptah, the Opener of the Ways, and Maldred was his agent. Maldred lies dead under Cinderholm and will not return. Hesper never learns the name.',
                   [], 'Nothing: canon answers this one.'),
        'letter': ('The name on the mason’s stone is Ptah. Hesper sails for Edrenne in Windmoon 1000.',
                   ['The letter was taken. Khaemthot is the queen’s prisoner in the lower archive.',
                    'He was turned, and serves the Black Weaver.',
                    'He is hiding, with the stone; the queen’s note is a lie.'],
                   'Whether Hesper arrives, and what she finds.'),
    }
    L, Rt = 80, W - 80
    c0, c1, c2 = L, L + 560, L + 560 + 690   # columns: the mystery, canon, the choices
    cw = [c1 - c0 - 50, c2 - c1 - 50, Rt - c2 - 40]
    y = 320
    d.text((c1 + 25, y), 'Canon settles', font=BOLD(42), fill=INK)
    d.text((c2 + 25, y), 'The referee chooses', font=BOLD(42), fill=INK)
    y += 76
    d.line([(L, y), (Rt, y)], fill=RED, width=4)
    fixf, chf, chi = REG(38), REG(38), ITAL(38)
    rows = []
    for k, (fixed, choices, open_) in R.items():
        t, q = MYSTERIES[k]
        h1 = len(wrap(d, t, UNC(46), cw[0])) * 54 + 10 + len(wrap(d, q, ITAL(40), cw[0])) * 46
        h2 = len(wrap(d, fixed, fixf, cw[1])) * 46
        h3 = sum(len(wrap(d, c, chf, cw[2] - 50)) * 46 + 14 for c in choices) + (len(wrap(d, open_, chi, cw[2])) * 46 if open_ else 0)
        rows.append((k, fixed, choices, open_, max(h1, h2, h3)))
    gap = (H - 60 - y - sum(r[4] for r in rows)) / len(rows)
    for i, (k, fixed, choices, open_, h) in enumerate(rows):
        top = y + gap / 2
        if i % 2 == 0:
            d.rectangle((L, y + 2, Rt, y + h + gap - 2), fill=BAND)
        t, q = MYSTERIES[k]
        yy = para(d, (c0 + 25, top), t, UNC(46), cw[0], fill=RED, gap=54 / 46)
        para(d, (c0 + 25, yy + 10), q, ITAL(40), cw[0], gap=46 / 40)
        para(d, (c1 + 25, top), fixed, fixf, cw[1], gap=46 / 38)
        yy = top
        for n, c in enumerate(choices, 1):
            d.text((c2 + 25, yy), f'{n}.', font=BOLD(38), fill=RED)
            yy = para(d, (c2 + 75, yy), c, chf, cw[2] - 50, gap=46 / 38) + 14
        if open_:
            para(d, (c2 + 25, yy), ('Left open: ' + open_[0].lower() + open_[1:]) if choices else open_, chi, cw[2], gap=46 / 38)
        y += h + gap
        d.line([(L, y), (Rt, y)], fill=RULE, width=2)
    for x in (c1, c2):
        d.line([(x, 396), (x, y)], fill=RULE, width=2)
    return im


def clear_paper(im):
    """The open paper round the drawing turns transparent, so the page's own paper shows
    (a viewer renders an image's cream a shade off the page's, which shows as a box)."""
    im = im.convert('RGBA')
    ImageDraw.floodfill(im, (0, 0), (0, 0, 0, 0), thresh=0)
    return im


if __name__ == '__main__':
    clear_paper(shape_of_the_world()).save('img/gm144_plate_shape_of_the_world.png')
    print('gm144_plate_shape_of_the_world')
    clear_paper(god_cycle()).save('img/gm145_diagram_god.png')
    print('gm145_diagram_god')
    clear_paper(pale_lords_kin()).save('img/gm146_plate_pale_lords_kin.png')
    print('gm146_plate_pale_lords_kin')
    clear_paper(mysteries_web()).save('img/gm160_plate_mysteries_web.png')
    print('gm160_plate_mysteries_web')
    clear_paper(mysteries_choices()).save('img/gm161_plate_mysteries_choices.png')
    print('gm161_plate_mysteries_choices')
