"""Frame the book's map in the house style (2026-12-12).
Usage: python3 make_map_frame.py  ->  img/map_framed.jpg (Part III's divider page)

img/map.jpg (the labelled hex map, as shipped) still carries the old dotted, isometric
border; this crops it away and sets the map in the book's own frame: a thin ink line
round the map, paper, then the red double rule the cartouches use, with a small red
lozenge at each corner.
"""
from PIL import Image, ImageDraw

INK, PAPER, RED = (28, 23, 18), (251, 246, 234), (139, 26, 26)
CROP = (70, 64, 2328, 3226)   # inside the old border


def frame():
    m = Image.open('img/map.jpg').convert('RGB').crop(CROP)
    pad = 70
    W, H = m.width + 2 * pad, m.height + 2 * pad
    im = Image.new('RGB', (W, H), PAPER)
    im.paste(m, (pad, pad))
    d = ImageDraw.Draw(im)
    d.rectangle((pad - 3, pad - 3, pad + m.width + 2, pad + m.height + 2), outline=INK, width=4)
    o1, o2 = 30, 14            # the heavy rule, and the fine one outside it
    d.rectangle((pad - o1, pad - o1, W - pad + o1 - 1, H - pad + o1 - 1), outline=RED, width=7)
    d.rectangle((pad - o1 - o2, pad - o1 - o2, W - pad + o1 + o2 - 1, H - pad + o1 + o2 - 1), outline=RED, width=3)
    r = 22
    for cx in (pad - o1 + 3, W - pad + o1 - 4):
        for cy in (pad - o1 + 3, H - pad + o1 - 4):
            d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=RED, outline=PAPER)
            d.polygon([(cx, cy - 8), (cx + 8, cy), (cx, cy + 8), (cx - 8, cy)], fill=PAPER)
    return im


if __name__ == '__main__':
    frame().save('img/map_framed.jpg', quality=92)
    print('map_framed')
