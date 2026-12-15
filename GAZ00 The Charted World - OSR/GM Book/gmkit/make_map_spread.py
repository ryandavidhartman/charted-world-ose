"""Draw the map spread (NEXT_STEPS item 16.9, 2026-12-13).
Usage: python3 make_map_spread.py  ->  img/mapspread_left.jpg, img/mapspread_right.jpg

The labelled hex map's lands (the sea and the key below them cut away) laid across a
two-page spread, 17 x 11 in, in the house frame: the red double rule with lozenges round
the whole spread, a thin ink line round the map. The map fills the left page and most of
the right; the rest of the right page is paper, where build.py sets the nations' sigils
with their page numbers. Drawn at 200 dpi and cut at the gutter into two page images.
"""
from PIL import Image, ImageDraw

SRC = '../../../planning/archive/experimental/New World Hex (Charted).png'
INK, PAPER, RED = (28, 23, 18), (251, 246, 234), (139, 26, 26)
DPI = 200
W, H = 17 * DPI, 11 * DPI
S = 4392 / 2400                       # source pixels per img/map.jpg pixel
CROP = [round(v * S) for v in (70, 64, 2328, 2160)]   # inside the old border, the lands only
TOP, BOT, LEFT = 0.55 * DPI, 10.45 * DPI, 0.55 * DPI  # the map's box on the spread


def draw():
    m = Image.open(SRC).convert('RGB').crop(CROP)
    h = int(BOT - TOP)
    w = round(h * m.width / m.height)
    m = m.resize((w, h), Image.LANCZOS)
    im = Image.new('RGB', (W, H), PAPER)
    x0, y0 = int(LEFT), int(TOP)
    im.paste(m, (x0, y0))
    d = ImageDraw.Draw(im)
    d.rectangle((x0 - 3, y0 - 3, x0 + w + 2, y0 + h + 2), outline=INK, width=4)
    o1, o2 = int(0.3 * DPI), 12        # the heavy rule, and the fine one outside it
    d.rectangle((o1, o1, W - o1 - 1, H - o1 - 1), outline=RED, width=6)
    d.rectangle((o1 - o2, o1 - o2, W - o1 + o2 - 1, H - o1 + o2 - 1), outline=RED, width=3)
    r = 20
    for cx in (o1 + 2, W - o1 - 3):
        for cy in (o1 + 2, H - o1 - 3):
            d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=RED, outline=PAPER)
            d.polygon([(cx, cy - 7), (cx + 7, cy), (cx, cy + 7), (cx - 7, cy)], fill=PAPER)
    print(f'map {w / DPI:.2f} x {h / DPI:.2f} in; panel from {(x0 + w) / DPI - 8.5:.2f} in on the right page')
    return im


if __name__ == '__main__':
    im = draw()
    im.crop((0, 0, W // 2, H)).save('img/mapspread_left.jpg', quality=90)
    im.crop((W // 2, 0, W, H)).save('img/mapspread_right.jpg', quality=90)
