"""Process raw rendered art into build-ready images for img/.

Usage: python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...
Reads each file from ../images/ (a .png raw is fine: output is always .jpg),
processes by its opener/spot/portrait naming (portraits are spots, made
grey first, since the renders sometimes slip in a touch of color, and
scaled to 800 px wide); the GAZ01 DM's Book copy of the Player's Guide script
convention (see CLAUDE.md "Preparing new images"), and writes the result
to img/ under the same filename. The cover and map.jpg are used unchanged
and should not be passed to this script.
"""
import sys
import numpy as np
from PIL import Image, ImageEnhance

SRC_DIR = '../images'
DST_DIR = 'img'
PAPER = (0xfb, 0xf6, 0xea)  # #fbf6ea
# openers whose 2:1 crop must sit off-centre: pixels from the top (default centred)
CROP_TOP = {}


# The colour openers are graded toward GAZ00's: its openers were painted in rich, saturated colour
# (mean HSV saturation 90-151, most 115-150); ours come out of the ink-and-wash prompts paler.
# Each opener's saturation is scaled toward TARGET_SAT (at most doubled, never lowered), then a
# small contrast lift and a touch of warmth, as GAZ00's golden light has.
TARGET_SAT = 112


def grade(im):
    hsv = np.asarray(im.convert('HSV')).astype(np.float32)
    k = float(np.clip(TARGET_SAT / max(hsv[..., 1].mean(), 1), 1.0, 2.0))
    hsv[..., 1] = np.clip(hsv[..., 1] * k, 0, 255)
    out = ImageEnhance.Contrast(Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB')).enhance(1.06)
    a = np.asarray(out).astype(np.float32)
    a[..., 0] *= 1.03
    a[..., 2] *= 0.96
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def process_opener(name):
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    w, h = im.size
    target_h = w // 2  # crop to exactly 2:1
    top = CROP_TOP.get(name, (h - target_h) // 2)
    im = grade(im.crop((0, top, w, top + target_h)))
    im.save(f'{DST_DIR}/{out_name(name)}', quality=92)


def out_name(name):
    return name.rsplit('.', 1)[0] + '.jpg'


def process_spot(name, grey=False):
    im = Image.open(f'{SRC_DIR}/{name}').convert('RGB')
    if grey:
        im = im.convert('L').convert('RGB')
        im = im.resize((800, round(im.height * 800 / im.width)), Image.LANCZOS)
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
    im.save(f'{DST_DIR}/{out_name(name)}', quality=92)


def main(names):
    for name in names:
        if '_opener_' in name:
            process_opener(name)
            print(f'opener: {name}')
        elif '_portrait_' in name:
            process_spot(name, grey=True)
            print(f'portrait: {name}')
        elif '_spot_' in name:
            process_spot(name)
            print(f'spot:   {name}')
        else:
            print(f'skip (not opener/spot, copy unchanged if needed): {name}')


if __name__ == '__main__':
    main(sys.argv[1:])
