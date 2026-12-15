"""Cut the Part III regional maps out of the labelled hex map.

Usage: python3 make_region_maps.py

Reads planning/archive/experimental/New World Hex (Charted).png (the book's map)
and writes one crop per Part III region spread to img/gm13N_map_<region>.jpg,
1400px wide. Boxes are in the coordinates of a 1019px-wide copy of the map
(1019 = 4392 / 4.31), so they can be read off a thumbnail. Places off the
map's edge get an arrow label at that edge (OFFMAP).
"""
from PIL import Image, ImageDraw, ImageFont

SRC = '../../../planning/archive/experimental/New World Hex (Charted).png'
SCALE = 4392 / 1019
WIDTH = 1400

REGIONS = [  # file, (left, top, right, bottom) on the 1019px thumbnail
    ('gm135_map_southern_coast', (95, 470, 715, 860)),
    ('gm136_map_heartlands', (25, 300, 905, 740)),
    ('gm137_map_broken_middle', (28, 26, 700, 380)),
    ('gm138_map_north', (440, 26, 988, 400)),
    ('gm139_map_east', (560, 500, 988, 880)),
]

OFFMAP = {  # file: (label lines, which edge)
    'gm139_map_east': (['To Caelanthe', 'and the Isle of', 'Daybreak'], 'east'),
}


def label_edge(im, lines, edge):
    d = ImageDraw.Draw(im)
    font = ImageFont.truetype('fonts/EBGaramond-Bold.ttf', round(im.width / 30))
    lh = font.size * 1.15
    tw = max(d.textlength(t, font=font) for t in lines)
    pad = font.size * 0.5
    arrow = font.size * 1.6
    w, h = tw + 2 * pad + arrow, lh * len(lines) + 2 * pad
    x1 = im.width - font.size * 0.4
    x0 = x1 - w
    y0 = im.height * 0.55
    d.rectangle((x0, y0, x1, y0 + h), fill='#fbf6ea', outline='#1c1712', width=3)
    for i, t in enumerate(lines):
        d.text((x0 + pad, y0 + pad + i * lh), t, font=font, fill='#1c1712')
    ay = y0 + h / 2  # an arrow pointing off the edge
    ax = x1 - pad
    d.polygon([(ax, ay), (ax - arrow * 0.7, ay - arrow * 0.45),
               (ax - arrow * 0.7, ay + arrow * 0.45)], fill='#8b1a1a')


def main():
    src = Image.open(SRC).convert('RGB')
    for name, box in REGIONS:
        im = src.crop(tuple(round(v * SCALE) for v in box))
        im = im.resize((WIDTH, round(WIDTH * im.height / im.width)), Image.LANCZOS)
        if name in OFFMAP:
            label_edge(im, *OFFMAP[name])
        im.save(f'img/{name}.jpg', 'JPEG', quality=90)
        print(name, im.size)


if __name__ == '__main__':
    main()
