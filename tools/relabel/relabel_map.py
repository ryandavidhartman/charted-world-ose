#!/usr/bin/env python3
# Usage: python3 relabel_map.py <map.png> <out.png> <spec.json>   (needs opencv-python-headless, Pillow)
# The spec lists each label: boxes to erase, the new text and where to centre it; the hex-grid lattice
# vectors (measure them by autocorrelation); "force" boxes for letters fused with a river or coast.
# Relabel a hex overview map: erase old labels (dark glyphs inside given boxes) by inpainting, letter new ones.
import sys, json, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
src, out, spec = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
im = cv2.cvtColor(np.array(Image.open(src).convert('RGB')), cv2.COLOR_RGB2BGR)
mask = np.zeros(im.shape[:2], np.uint8)
protect = np.zeros(im.shape[:2], np.uint8)
orig = im.copy()
gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
for lab in spec['labels']:
    for (x0, y0, x1, y1) in lab['erase']:
        sub = (gray[y0:y1, x0:x1] < spec.get('dark', 95)).astype(np.uint8)
        n, cc, st, _ = cv2.connectedComponentsWithStats(sub, 8)
        for i in range(1, n):
            x, y, w, h, a = st[i]
            touches = x == 0 or y == 0 or x + w >= x1 - x0 or y + h >= y1 - y0
            if not touches and h <= spec.get('glyph_h', 16) and w <= 30:
                mask[y0:y1, x0:x1][cc == i] = 255
            elif touches:   # a river, coast or border running through: keep it exactly as it was
                protect[y0:y1, x0:x1][cc == i] = 255
for (x0, y0, x1, y1) in spec.get('force', []):          # glyphs joined to a river or coast: erase every dark pixel here
    mask[y0:y1, x0:x1][gray[y0:y1, x0:x1] < spec.get('dark', 95)] = 255
    protect[y0:y1, x0:x1] = 0
mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=spec.get('grow', 2))
H, W = mask.shape
dark = spec.get('dark', 95)
blur = cv2.GaussianBlur(cv2.inpaint(im, mask, 5, cv2.INPAINT_TELEA), (0, 0), 3)   # background colour without the letters
V = [tuple(v) for v in spec.get('lattice', [])]
base_c = sorted({(a * v1[0] + b * v2[0], a * v1[1] + b * v2[1]) for v1 in V for v2 in V for a in (-2, -1, 0, 1, 2) for b in (-1, 0, 1)} - {(0, 0)},
                key=lambda d: d[0] ** 2 + d[1] ** 2)[:16]
src = im.copy(); left = np.zeros_like(mask)
for lab in spec['labels']:
    boxes = lab['erase'] + [f for f in spec.get('force', []) if any(f[0] < b[2] and f[2] > b[0] and f[1] < b[3] and f[3] > b[1] for b in lab['erase'])]
    x0 = max(0, min(b[0] for b in boxes) - 6); y0 = max(0, min(b[1] for b in boxes) - 6)
    x1 = min(W, max(b[2] for b in boxes) + 6); y1 = min(H, max(b[3] for b in boxes) + 6)
    m = mask[y0:y1, x0:x1]; keep = (m == 0)
    # refine each lattice offset for this spot: the scan's grid drifts a pixel or two across the sheet
    scored = []
    for cdx, cdy in base_c:
        best = None
        for ddx in range(-3, 4):
            for ddy in range(-3, 4):
                dx, dy = cdx + ddx, cdy + ddy
                if x0 + dx < 0 or y0 + dy < 0 or x1 + dx > W or y1 + dy > H: continue
                sh = src[y0 + dy:y1 + dy, x0 + dx:x1 + dx]; shm = mask[y0 + dy:y1 + dy, x0 + dx:x1 + dx] == 0
                ok = keep & shm
                if ok.sum() < 50: continue
                e = float(np.mean((sh[ok].astype(int) - src[y0:y1, x0:x1][ok].astype(int)) ** 2))
                if best is None or e < best[0]: best = (e, dx, dy)
        if best: scored.append(best)
    scored.sort()
    for yy, xx in zip(*np.nonzero(m)):
        y, x = y0 + yy, x0 + xx
        for e, dx, dy in scored:
            sx, sy = x + dx, y + dy
            if 0 <= sx < W and 0 <= sy < H and not mask[sy, sx] and gray[sy, sx] >= dark                     and np.abs(blur[sy, sx].astype(int) - blur[y, x].astype(int)).max() < spec.get('tol', 30):
                im[y, x] = src[sy, sx]; break
        else:
            left[y, x] = 255
im = cv2.inpaint(im, left, 3, cv2.INPAINT_TELEA)
im[protect > 0] = orig[protect > 0]
cv2.imwrite(out.replace('.png', '-mask.png'), mask)
base = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)).convert('RGBA')
K = 4
layer = Image.new('RGBA', (base.width * K, base.height * K), (0, 0, 0, 0))
d = ImageDraw.Draw(layer)
big = ImageFont.truetype(spec['font'], int(spec['size'] * K))
small = ImageFont.truetype(spec['font'], int(spec['size'] * spec.get('sc', 0.8) * K))
ink = tuple(spec.get('ink', [45, 35, 35])) + (255,)
def runs(word):   # small caps: initial letter big, the rest small
    return [(word[0], big), (word[1:], small)] if word else []
def width(line):
    w = 0
    for i, word in enumerate(line.split(' ')):
        if i: w += d.textlength(' ', font=big)
        for t, f in runs(word): w += d.textlength(t, font=f)
    return w
for lab in spec['labels']:
    lines = lab['text']
    cx, cy = lab['center'][0] * K, lab['center'][1] * K
    lh = spec['size'] * K * spec.get('leading', 1.25)
    top = cy - lh * (len(lines) - 1) / 2
    for li, line in enumerate(lines):
        x = cx - width(line) / 2 + lab.get('dx', [0] * len(lines))[li] * K
        y = top + li * lh
        for i, word in enumerate(line.split(' ')):
            if i: x += d.textlength(' ', font=big)
            for t, f in runs(word):
                d.text((x, y), t, font=f, fill=ink, anchor='ls' if False else 'lm', stroke_width=spec.get('stroke', 0) * K, stroke_fill=ink)
                x += d.textlength(t, font=f)
layer = layer.resize(base.size, Image.LANCZOS)
Image.alpha_composite(base, layer).convert('RGB').save(out)
