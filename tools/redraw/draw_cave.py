#!/usr/bin/env python3
"""Draw a small keyed cave plan in the project's map style, from shapes placed by hand.

    python3 draw_cave.py <spec.json> <out.png>

Unlike redraw_city.py this traces no source plan: the spec gives the cave's chambers as
polygons (x, y in the spec's canvas pixels), the sea, the shingle, the high-tide line, paths,
numbered places and labels. Edges are roughened with seeded noise so the rock looks natural.
"""
import json, math, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

spec = json.load(open(sys.argv[1])); out = sys.argv[2]
W, H = spec['size']; S = spec.get('supersample', 3)
C = {k: tuple(v) for k, v in spec['colors'].items()}
F = spec['fonts']
rnd = random.Random(spec.get('seed', 7))

def font(kind, px): return ImageFont.truetype(F[kind], int(px * S))
def sc(p): return (p[0] * S, p[1] * S)

def rough(poly, step=14, amp=6, closed=True):
    """Subdivide a polygon and push each point in or out a little, smoothed."""
    pts = poly + ([poly[0]] if closed else [])
    outp = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0) / step))
        for i in range(n):
            t = i / n
            outp.append([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t])
    if not closed: outp.append(list(pts[-1]))
    off = [rnd.uniform(-amp, amp) for _ in outp]
    off = [(off[i - 1] + 2 * off[i] + off[(i + 1) % len(off)]) / 4 for i in range(len(off))]
    res = []
    for i, (x, y) in enumerate(outp):
        a, b = outp[i - 1], outp[(i + 1) % len(outp)]
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        k = 0 if (not closed and i in (0, len(outp) - 1)) else off[i]
        res.append((x + nx * k, y + ny * k))
    return res

img = Image.new('RGB', (W * S, H * S), C['rock'])
d = ImageDraw.Draw(img)

# stipple the rock
for _ in range(int(W * H / 18)):
    x, y = rnd.uniform(0, W), rnd.uniform(0, H)
    r = rnd.uniform(0.6, 1.4) * S
    d.ellipse([x * S - r, y * S - r, x * S + r, y * S + r], fill=C['rock_dot'])

# sea and shingle
sea = rough(spec['sea'], amp=4)
shingle = rough(spec['shingle'], amp=5)
d.polygon([sc(p) for p in shingle], fill=C['shingle'])
d.polygon([sc(p) for p in sea], fill=C['water'])
for k in range(1, 4):                                       # swell lines
    for seg in spec['swell']:
        line = rough([[x, y + k * 16] for x, y in seg], amp=3, closed=False)
        d.line([sc(p) for p in line], fill=C['water_line'], width=int(1.2 * S))

# chambers (cave floor) as one shape, with an ink edge round the whole of it
mask = Image.new('L', img.size, 0); md = ImageDraw.Draw(mask)
for poly in spec['chambers']:
    md.polygon([sc(p) for p in rough(poly, amp=7)], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2 * S)).point(lambda v: 255 if v > 128 else 0)
edge = mask.filter(ImageFilter.MaxFilter(2 * int(1.4 * S) + 1))
img.paste(C['ink'], (0, 0), edge)
img.paste(C['floor'], (0, 0), mask)
d = ImageDraw.Draw(img)
for x0_, y0_, x1_, y1_ in spec.get('openings', []):          # a cave mouth: floor over the ink edge
    d.rectangle([sc((x0_, y0_)), sc((x1_, y1_))], fill=C['floor'])

# pebbles on the shingle: drawn after, clipped by colour test
px = img.load()
for _ in range(2600):
    x, y = rnd.uniform(0, W), rnd.uniform(0, H)
    if px[int(x * S), int(y * S)] == C['shingle']:
        r = rnd.uniform(0.8, 2.0) * S
        d.ellipse([x * S - r, y * S - r, x * S + r, y * S + r], outline=C['ink_soft'], width=max(1, S // 2))

def dashed(pts, color, width, dash=10, gap=7):
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        L = math.hypot(x1 - x0, y1 - y0); t = 0
        while t < L:
            t1 = min(t + dash, L)
            a = (x0 + (x1 - x0) * t / L, y0 + (y1 - y0) * t / L)
            b = (x0 + (x1 - x0) * t1 / L, y0 + (y1 - y0) * t1 / L)
            d.line([sc(a), sc(b)], fill=color, width=int(width * S))
            t += dash + gap

for line in spec.get('dashed', []):
    dashed(line['points'], C[line.get('color', 'ink')], line.get('width', 1.6),
           line.get('dash', 10), line.get('gap', 7))

for g in spec.get('gates', []):                             # a short heavy bar with ticks
    (x0, y0), (x1, y1) = g
    d.line([sc((x0, y0)), sc((x1, y1))], fill=C['ink'], width=int(4 * S))
    for t in (0.2, 0.4, 0.6, 0.8):
        x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
        d.line([sc((x - 4, y - 4)), sc((x + 4, y + 4))], fill=C['ink'], width=int(1.4 * S))

for b in spec.get('boats', []):                             # a boat drawn up: a pointed hull
    cx, cy, ang, L = b
    ca, sa = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    hull = [(-L / 2, 0), (-L / 4, -L / 7), (L / 4, -L / 7), (L / 2, 0), (L / 4, L / 7), (-L / 4, L / 7)]
    pts = [(cx + x * ca - y * sa, cy + x * sa + y * ca) for x, y in hull]
    d.polygon([sc(p) for p in pts], fill=C['floor'], outline=C['ink'])
    d.line([sc(pts[0]), sc(pts[3])], fill=C['ink_soft'], width=int(1 * S))

def text(xy, s, f, fill, anchor='mm'):
    d.text(sc(xy), s, font=f, fill=fill, anchor=anchor)

for lab in spec.get('labels', []):
    f = font(lab.get('font', 'serif_italic'), lab.get('size', 15))
    for i, line in enumerate(lab['text']):
        text((lab['at'][0], lab['at'][1] + i * lab.get('size', 15) * 1.15), line, f, C[lab.get('color', 'ink')],
             lab.get('anchor', 'mm'))

fn = font('serif_bold', 17)
for n, (x, y) in spec['numbered'].items():
    r = 13
    d.ellipse([sc((x - r, y - r)), sc((x + r, y + r))], fill=C['paper'], outline=C['red'], width=int(2 * S))
    text((x, y + 1), n, fn, C['red'])

# title, scale bar, compass
t = spec['title']
text(t['at'], t['text'], font('uncial', t.get('size', 26)), C['red'], 'lm')
sb = spec['scalebar']; (x, y), L = sb['at'], sb['length']
d.rectangle([sc((x, y)), sc((x + L, y + 6))], outline=C['ink'], width=int(1.2 * S))
d.rectangle([sc((x, y)), sc((x + L / 2, y + 6))], fill=C['ink'])
text((x + L / 2, y + 20), sb['label'], font('serif', 13), C['ink'])
cx, cy = spec['compass']
d.polygon([sc((cx, cy - 26)), sc((cx - 7, cy)), sc((cx + 7, cy))], fill=C['red'])
d.polygon([sc((cx, cy + 20)), sc((cx - 7, cy)), sc((cx + 7, cy))], outline=C['ink'], fill=C['paper'])
text((cx, cy - 38), 'N', font('serif_bold', 15), C['ink'])

d.rectangle([sc((3, 3)), sc((W - 3, H - 3))], outline=C['red'], width=int(2 * S))
img = img.resize((W * 2, H * 2), Image.LANCZOS)
img.save(out)
print('wrote', out, img.size)
