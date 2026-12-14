"""Process raw rendered art into build-ready images for img/.

Usage: python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...
Reads each file from ../images/, processes by its opener/spot naming
convention (see CLAUDE.md "Preparing new images"), and writes the result
to img/ under the same filename, always as a JPEG (a .png source becomes
.jpg), except sigils (NN_sigil_name.png), which are cut out along their
outer ring and written as 400px PNGs with a transparent background. The cover and map.jpg are used unchanged and should not be passed
to this script.
"""
import os
import sys
from PIL import Image, ImageDraw

SRC_DIR = '../images'
DST_DIR = 'img'
PAPER = (0xfb, 0xf6, 0xea)  # #fbf6ea


def out_name(name):
    return os.path.splitext(name)[0] + '.jpg'


def process_opener(name):
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    w, h = im.size
    if w >= 2 * h:  # wider than 2:1: crop the sides instead
        left = (w - 2 * h) // 2
        im = im.crop((left, 0, left + 2 * h, h))
    else:  # crop to exactly 2:1
        target_h = w // 2
        top = (h - target_h) // 2
        im = im.crop((0, top, w, top + target_h))
    im.save(f'{DST_DIR}/{out_name(name)}', 'JPEG', quality=92)


def process_divider(name):
    # a Part divider fills a whole letter page: centre-crop to 8.5:11
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    w, h = im.size
    if w * 11 > h * 8.5:  # too wide: crop the sides
        tw = round(h * 8.5 / 11)
        im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    else:  # too tall: crop top and bottom
        th = round(w * 11 / 8.5)
        im = im.crop((0, (h - th) // 2, w, (h - th) // 2 + th))
    im.save(f'{DST_DIR}/{out_name(name)}', 'JPEG', quality=92)


def process_spot(name):
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    # lighten each channel by 255/232, capped at 255
    lighten = [min(255, round(i * 255 / 232)) for i in range(256)]
    im = im.point(lighten * 3)
    # multiply by the paper colour so white paper turns cream
    r, g, b = im.split()
    mult_r = [round(i * PAPER[0] / 255) for i in range(256)]
    mult_g = [round(i * PAPER[1] / 255) for i in range(256)]
    mult_b = [round(i * PAPER[2] / 255) for i in range(256)]
    r = r.point(mult_r)
    g = g.point(mult_g)
    b = b.point(mult_b)
    im = Image.merge('RGB', (r, g, b))
    im.save(f'{DST_DIR}/{out_name(name)}', 'JPEG', quality=92)


def process_sigil(name):
    # a nation's sigil: find the outer ring (the darkest ink), crop to it,
    # and make everything outside the circle transparent
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    dark = im.convert('L').point(lambda v: 255 if v < 90 else 0)
    left, top, right, bottom = dark.getbbox()
    side = max(right - left, bottom - top)
    cx, cy = (left + right) / 2, (top + bottom) / 2
    box = (round(cx - side / 2), round(cy - side / 2),
           round(cx + side / 2), round(cy + side / 2))
    im = im.crop(box)
    big = 4 * im.size[0]  # draw the mask large, then shrink, for a smooth edge
    mask = Image.new('L', (big, big), 0)
    ImageDraw.Draw(mask).ellipse((2, 2, big - 3, big - 3), fill=255)
    mask = mask.resize(im.size, Image.LANCZOS)
    im.putalpha(mask)
    im = im.resize((400, 400), Image.LANCZOS)
    im.save(f'{DST_DIR}/{os.path.splitext(name)[0]}.png', 'PNG', optimize=True)


def main(names):
    for name in names:
        if '_opener_' in name:
            process_opener(name)
            print(f'opener: {name}')
        elif '_divider_' in name:
            process_divider(name)
            print(f'divider: {name}')
        elif '_sigil_' in name:
            process_sigil(name)
            print(f'sigil:  {name}')
        elif '_spot_' in name or '_plate_' in name:  # full-page plates are ink, like spots
            process_spot(name)
            print(f'spot:   {name}')
        else:
            print(f'skip (not opener/divider/spot, copy unchanged if needed): {name}')


if __name__ == '__main__':
    main(sys.argv[1:])
