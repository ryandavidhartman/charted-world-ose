#!/usr/bin/env python3
"""Extract the geography of a detailed hex map (terrain coloured per hex), for redraw_detail.py.

    python3 extract_detail.py <panel.png> <work dir> <spec.json>

<panel.png> is the map panel cropped inside its frame (for GAZ1's big map: the left panel of
GAZ1-9193-MAP.jpg, crop (79, 95, 3200, 3264)). Writes to the work dir:
  lattice.json         the hex grid: two repeat vectors and an origin, from the scan's grid lines
  hexes_cls.json       every hex: lattice index, centre, colour and symbol measurements, and its
                       terrain in 't' (w water, c clear, f light forest, F heavy forest, h hills,
                       M mountains, m moor, s swamp, ? unknown: filled from the neighbours later)
  valdren_hexes.json   the hexes inside the national border, flooded from spec['seed_inside']
                       without crossing the source's red border lines
  water.npy            the sea and lakes (wide water); rivers.npy the narrow water bands
  river_skel.npy       the rivers' centre lines (one pixel wide)
Only where things are is taken from the scan; nothing of its artwork is copied.
"""
import json, sys
from collections import deque
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd

Image.MAX_IMAGE_PIXELS = None


def lattice_and_hexes(panel, work, va=(0, 73.0), vb=(64.0, 36.5)):
    im = np.asarray(Image.open(panel).convert('RGB')).astype(np.float32)
    H, W = im.shape[:2]; g = im.mean(2)
    gridm = (g < 70).astype(np.float32)
    p = gridm[H // 4:H // 4 + 2048, W // 4:W // 4 + 2048] - gridm.mean()
    N = 4096
    F = np.fft.fft2(p, s=(N, N)); ac = np.fft.fftshift(np.real(np.fft.ifft2(F * np.conj(F)))); c = N // 2
    def peak(dx, dy, r=8):
        win = ac[c + dy - r:c + dy + r + 1, c + dx - r:c + dx + r + 1]; j, i = np.unravel_index(win.argmax(), win.shape)
        y, x = c + dy - r + j, c + dx - r + i
        fx = (ac[y, x - 1] - ac[y, x + 1]) / (2 * (ac[y, x - 1] - 2 * ac[y, x] + ac[y, x + 1]))
        fy = (ac[y - 1, x] - ac[y + 1, x]) / (2 * (ac[y - 1, x] - 2 * ac[y, x] + ac[y + 1, x]))
        return np.array([x - c + fx, y - c + fy])
    A = peak(round(va[0] * 10), round(va[1] * 10)) / 10
    B = peak(round(vb[0] * 10), round(vb[1] * 10)) / 10
    dist = nd.distance_transform_edt(gridm == 0)
    I, J = np.meshgrid(np.arange(-5, 60), np.arange(-5, 60)); I, J = I.ravel(), J.ravel()
    best, O = -1, None
    for ox in np.arange(0, B[0], 1.0):
        for oy in np.arange(0, A[1], 1.0):
            cx = ox + I * A[0] + J * B[0]; cy = oy + I * A[1] + J * B[1]
            m = (cx > 40) & (cx < W - 40) & (cy > 40) & (cy < H - 40)
            s = dist[cy[m].astype(int), cx[m].astype(int)].mean()
            if s > best: best, O = s, np.array([ox, oy])
    json.dump({'a': A.tolist(), 'b': B.tolist(), 'o': O.tolist(), 'size': [W, H]}, open(f'{work}/lattice.json', 'w'))
    print('lattice', A, B, O)

    # per hex: the fill colour (a disc inside it, symbols excluded), and the tree symbols' extent
    r = 0.33 * abs(A[1]); R2 = 30
    yy, xx = np.mgrid[-int(r):int(r) + 1, -int(r):int(r) + 1]; disc = xx ** 2 + yy ** 2 <= r * r
    y2, x2 = np.mgrid[-R2:R2 + 1, -R2:R2 + 1]; disc2 = np.hypot(x2, y2) <= 28; X2 = x2[disc2]
    hexes = []
    for i in range(-60, 120):
        for j in range(-60, 120):
            cx = O[0] + i * A[0] + j * B[0]; cy = O[1] + i * A[1] + j * B[1]
            if not (R2 < cx < W - R2 and R2 < cy < H - R2): continue
            px = im[int(cy) - int(r):int(cy) + int(r) + 1, int(cx) - int(r):int(cx) + int(r) + 1][disc]
            gg = px.mean(1)
            e = {'i': i, 'j': j, 'x': round(float(cx), 1), 'y': round(float(cy), 1),
                 'fill': [round(float(v)) for v in np.median(px[gg >= np.percentile(gg, 40)], 0)]}
            q = im[int(cy) - R2:int(cy) + R2 + 1, int(cx) - R2:int(cx) + R2 + 1][disc2]
            qg = q.mean(1); ref = np.percentile(qg, 85)
            t = (qg < ref - 28) & (q[:, 1] > q[:, 0] + 15)          # tree pixels: darker green
            e['tree'] = round(float(t.mean()), 3)
            e['span'] = float(np.percentile(X2[t], 95) - np.percentile(X2[t], 5)) if t.sum() > 30 else 0.0
            hexes.append(e)
    for e in hexes: e['t'] = classify(e)
    json.dump(hexes, open(f'{work}/hexes_cls.json', 'w'))
    from collections import Counter
    print(len(hexes), 'hexes', Counter(e['t'] for e in hexes))


def classify(e):
    """GAZ1's palette: blue water; dark red mountains; orange hills; one green for the rest, told
    apart by its symbol: none (clear), one tree (light forest), a clump (heavy forest), tufts on a
    teal fill (moor) or on a pale yellow-green fill (swamp)."""
    R, G, B = e['fill']
    if B > R + 45 and B > G: return 'w'
    if R > 130 and G < 105: return 'M'
    if R > 165 and R > G + 25 and B < 140: return 'h'
    if R > 180 and G > 200 and 135 < B < 195: return 's'
    if G > R + 20:
        t = e['tree']
        if B >= 122 and t < 0.09: return 's' if R > 175 else 'm'
        if t < 0.08 or t > 0.55: return 'c'                          # > 0.55: water, not trees
        return 'F' if e['span'] >= 32 else 'f'
    return '?'


def border(work, seed):
    """Flood the hexes inside the national border: two neighbours are apart where the line between
    their centres crosses the source's red border lines (thickened to bridge their gaps)."""
    lat = json.load(open(f'{work}/lattice.json')); A, B, O = (np.array(lat[k]) for k in 'abo')
    im = np.asarray(Image.open(f'{work}/panel.png').convert('RGB')).astype(int); R, G, Bc = im[..., 0], im[..., 1], im[..., 2]
    red = ((R > 170) & (G < 110) & (Bc < 100) & (R - G > 90)).astype(np.uint8)
    lab, n = nd.label(red, np.ones((3, 3))); sz = nd.sum(red, lab, range(1, n + 1))
    wall = cv2.dilate(np.isin(lab, 1 + np.nonzero(sz >= 60)[0]).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (27, 27))) > 0
    Hh, Ww = wall.shape
    hexes = json.load(open(f'{work}/hexes_cls.json')); D = {(h['i'], h['j']): h for h in hexes}
    NB = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
    def apart(a, b):
        c1 = O + a[0] * A + a[1] * B; c2 = O + b[0] * A + b[1] * B
        for t in np.linspace(0.3, 0.7, 9):
            x, y = (c1 + t * (c2 - c1)).astype(int)
            if 0 <= x < Ww and 0 <= y < Hh and wall[y, x]: return True
        return False
    start = min(D, key=lambda k: (D[k]['x'] - seed[0]) ** 2 + (D[k]['y'] - seed[1]) ** 2)
    V = {start}; q = deque([start])
    while q:
        k = q.popleft()
        for a, b in NB:
            m = (k[0] + a, k[1] + b)
            if m in D and m not in V and not apart(k, m): V.add(m); q.append(m)
    changed = True                                    # hexes on a barony line or under a red icon
    while changed:
        changed = False
        for k in D:
            if k not in V and sum((k[0] + a, k[1] + b) in V for a, b in NB) >= 4: V.add(k); changed = True
    json.dump(sorted(map(list, V)), open(f'{work}/valdren_hexes.json', 'w'))
    print(len(V), 'hexes inside the border')


def water_and_rivers(work):
    im = np.asarray(Image.open(f'{work}/panel.png').convert('RGB')).astype(int); R, G, Bc = im[..., 0], im[..., 1], im[..., 2]
    blue = ((Bc > R + 45) & (Bc > G)).astype(np.uint8)
    blue = cv2.morphologyEx(blue, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))   # through grid lines
    wide = cv2.morphologyEx(blue, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
    wide = cv2.dilate(wide, np.ones((5, 5), np.uint8)) & blue
    np.save(f'{work}/water.npy', wide > 0)
    riv = (blue > 0) & ~(wide > 0)
    np.save(f'{work}/rivers.npy', riv)
    riv = cv2.morphologyEx(riv.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    lab, n = nd.label(riv); sz = nd.sum(riv, lab, range(1, n + 1))
    np.save(f'{work}/river_skel.npy', thin(np.isin(lab, 1 + np.nonzero(sz > 400)[0])))
    print('water and river centre lines')


def thin(mask):
    """Zhang-Suen thinning of a boolean mask, vectorised with numpy."""
    m = np.pad(mask.astype(np.uint8), 1)
    while True:
        changed = False
        for step in (0, 1):
            P = [np.roll(np.roll(m, -dy, 0), -dx, 1) for dy, dx in
                 ((-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1))]
            Bn = sum(P)
            An = sum(((P[k] == 0) & (P[(k + 1) % 8] == 1)).astype(np.uint8) for k in range(8))
            if step == 0: c1, c2 = P[0] * P[2] * P[4], P[2] * P[4] * P[6]
            else: c1, c2 = P[0] * P[2] * P[6], P[0] * P[4] * P[6]
            rm = (m == 1) & (Bn >= 2) & (Bn <= 6) & (An == 1) & (c1 == 0) & (c2 == 0)
            if rm.any(): m[rm] = 0; changed = True
        if not changed: return m[1:-1, 1:-1] > 0


if __name__ == '__main__':
    panel, work, spec = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
    if panel != f'{work}/panel.png':
        Image.open(panel).save(f'{work}/panel.png')
    lattice_and_hexes(f'{work}/panel.png', work)
    border(work, spec['seed_inside'])
    water_and_rivers(work)
