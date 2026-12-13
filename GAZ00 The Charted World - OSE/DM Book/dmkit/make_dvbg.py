"""Draw the backgrounds of the Part title pages (NEXT_STEPS item 16.8).
Usage: python3 make_dvbg.py  ->  img/dvbg_<art>.jpg for every Part in build.py's PARTS

Each is the Part's own painting (or, for Part III, the map), washed back toward the
paper so the contents can sit over it: the facing page echoes the painting.
"""
import re
import cv2, numpy as np
from PIL import Image

PAPER = np.array([251, 246, 234], np.float32)
W, H = 1275, 1650   # 8.5 x 11 in at 150 dpi

def wash(src, keep=0.30):
    im = Image.open(src).convert('RGB')
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    a = np.asarray(im.crop((x, y, x + W, y + H)), np.float32)
    a = cv2.GaussianBlur(a, (0, 0), 1.6)
    grey = a.mean(axis=2, keepdims=True)
    a = grey + (a - grey) * 0.55                      # a little less colour
    # stronger at the edges, almost paper in the middle where the contents sit
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 1.414
    k = (keep * (0.35 + 0.95 * r ** 1.4)).clip(0, 0.6)[..., None]
    out = PAPER + (a - PAPER) * k
    return Image.fromarray(out.clip(0, 255).astype(np.uint8))

if __name__ == '__main__':
    src = open('build.py').read()
    for art in re.findall(r"^\s*\('part\d\.md', '\w+', '[^']*', '[^']*', '(\w+)'\)", src, flags=re.M):
        src = 'img/map_framed.jpg' if art == 'map' else f'img/{art}.jpg'   # Part III: the framed map
        wash(src).save(f'img/dvbg_{art}.jpg', quality=90)
        print(f'dvbg_{art}')
