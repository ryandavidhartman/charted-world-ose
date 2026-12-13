"""Draw the small "where" maps for the spreads' cartouches (NEXT_STEPS 16.5).

A spread opts in with a marker after its ## heading:
    <!-- where: 840,520 500 BC -->
x,y is the place on the book's map, in the 1098px-wide coordinates the
history maps use; the rest is the date the cartouche shows. A spread with no
place gives only a date:  <!-- where: - 3000 BC -->. A place beyond the map's
edge (x,y outside it) gets an arrow at the edge, pointing its way.
This writes img/loc_<spread-id>.jpg for every marker with a place; build.py
sets the cartouche over the spread's opener, in its lower left corner, or
its lower right with  <!-- where-right: ... -->. Rerun after adding a marker.
"""
import glob, re
from PIL import Image, ImageDraw
import numpy as np
import make_history_maps as H

BOX = (30, 30, 1066, 900)   # the part of the map shown: everything down past Corallis
W = 520                     # output width, px


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower().replace('’', '').replace("'", '')).strip('-')


def markers():
    for f in sorted(glob.glob('*.md')):
        title = None
        for line in open(f, encoding='utf-8'):
            if line.startswith('## '):
                title = line[3:].strip()
            m = re.match(r'<!-- where(?:-right)?: (-?\d+),(-?\d+) .* -->', line.strip())
            if m and title:
                yield slug(title), (int(m.group(1)), int(m.group(2)))


def main():
    # the hex map's own colors (borders, cities and roads taken out), a little muted
    a = np.array(Image.fromarray(H.clean()).resize((1098, 1508), Image.LANCZOS)).astype(float)
    grey = a.mean(2, keepdims=True)
    a = grey + (a - grey) * 0.7
    a = a * 0.85 + np.array(H.PAPER) * 0.15
    base = Image.fromarray(a.clip(0, 255).astype(np.uint8)).crop(BOX)
    f = W / base.width
    base = base.resize((W, round(base.height * f)), Image.LANCZOS)
    for name, (x, y) in markers():
        im = base.copy()
        d = ImageDraw.Draw(im)
        cx, cy = (x - BOX[0]) * f, (y - BOX[1]) * f
        if not (0 <= cx <= im.width and 0 <= cy <= im.height):  # beyond the map: an arrow at its edge
            ex, ey = min(max(cx, 60), im.width - 60), min(max(cy, 60), im.height - 60)
            dx, dy = cx - ex, cy - ey
            n = (dx * dx + dy * dy) ** 0.5
            ux, uy = dx / n, dy / n
            tip = (ex + ux * 48, ey + uy * 48)
            tail = (ex - ux * 40, ey - uy * 40)
            px, py = -uy, ux
            head = [tip, (tip[0] - ux * 40 + px * 28, tip[1] - uy * 40 + py * 28), (tip[0] - ux * 40 - px * 28, tip[1] - uy * 40 - py * 28)]
            d.line([tail, (tip[0] - ux * 30, tip[1] - uy * 30)], fill=H.PAPER, width=26)
            d.polygon([(a + ux * 0, b) for a, b in head], fill=H.PAPER)
            d.line([tail, (tip[0] - ux * 30, tip[1] - uy * 30)], fill=H.RED, width=14)
            d.polygon(head, fill=H.RED)
            im.save(f'img/loc_{name}.jpg', quality=92)
            print('loc_' + name, '(off the map)')
            continue
        d.ellipse((cx - 40, cy - 40, cx + 40, cy + 40), outline=H.PAPER, width=11)
        d.ellipse((cx - 40, cy - 40, cx + 40, cy + 40), outline=H.RED, width=6)
        d.ellipse((cx - 15, cy - 15, cx + 15, cy + 15), fill=H.RED, outline=H.PAPER, width=4)
        im.save(f'img/loc_{name}.jpg', quality=92)
        print('loc_' + name)


if __name__ == '__main__':
    main()
