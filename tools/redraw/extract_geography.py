#!/usr/bin/env python3
"""Extract the geography from a scanned hex overview map, for redraw_hexmap.py.

    python3 extract_geography.py <clean.png> <work dir> <spec.json>

<clean.png> is the scan with its labels erased (tools/relabel/relabel_map.py with empty text).
Writes to the work dir: terr.npy (territory id per pixel: regions split by the thick border
lines), sea.npy (land or sea per pixel), lattice.json (the hex grid: two repeat vectors and an
origin, measured from the scan's own grid lines), hexes.json (every hex: centre, territory,
how much of it is land), rivers.npy (the thin dark lines inside the land).
"""
import json, shutil, sys
import cv2, numpy as np
from scipy import ndimage as nd

clean, work, spec = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
shutil.copy(clean, f'{work}/clean.png')
im = cv2.cvtColor(cv2.imread(clean), cv2.COLOR_BGR2RGB).astype(int)
H, W = im.shape[:2]
R, G, B = im[..., 0], im[..., 1], im[..., 2]
g = im.mean(2)
x0, y0, x1, y1 = spec['inner']

# territories: the plane split by the thick border lines (coasts and rivers are thin and don't split)
dark = g < 100
thick = cv2.morphologyEx(dark.astype(np.uint8), cv2.MORPH_OPEN, np.ones((4, 4), np.uint8)) > 0
lab, n = nd.label(~thick)
idx = nd.distance_transform_edt(lab == 0, return_distances=False, return_indices=True)
terr = lab[idx[0], idx[1]]
np.save(f'{work}/terr.npy', terr)

# sea: the blue fill, except in territories the spec says are landlocked (a blue nation)
blue = (B > R + 40) & (B >= G - 5) & ~dark
landish = (~blue) & (g > 140)
for sx, sy in spec.get('landlocked', []):
    t = terr == terr[sy, sx]
    landish |= t & ~dark; blue &= ~t
known = blue | landish
idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True)
sea = cv2.medianBlur(blue[idx[0], idx[1]].astype(np.uint8) * 255, 5) > 127
np.save(f'{work}/sea.npy', sea)

# the hex grid: repeat vectors from the autocorrelation of the grid lines (measured over ten hexes
# for sub-pixel precision), then the origin that puts centres farthest from the lines
loc = cv2.medianBlur(g.astype(np.uint8), 9).astype(np.float32)
gridm = ((g < loc - 12) & (g > 95)).astype(np.float32)
gridm[:y0 + 2, :] = gridm[y1 - 2:, :] = 0; gridm[:, :x0 + 2] = gridm[:, x1 - 2:] = 0
p = gridm - gridm.mean()
F = np.fft.fft2(p, s=(1024, 1024)); ac = np.fft.fftshift(np.real(np.fft.ifft2(F * np.conj(F)))); c = 512
def peak(dx, dy, r=6):
    win = ac[c + dy - r:c + dy + r + 1, c + dx - r:c + dx + r + 1]; j, i = np.unravel_index(win.argmax(), win.shape)
    y, x = c + dy - r + j, c + dx - r + i
    fx = (ac[y, x - 1] - ac[y, x + 1]) / (2 * (ac[y, x - 1] - 2 * ac[y, x] + ac[y, x + 1]))
    fy = (ac[y - 1, x] - ac[y + 1, x]) / (2 * (ac[y - 1, x] - 2 * ac[y, x] + ac[y + 1, x]))
    return np.array([x - c + fx, y - c + fy])
va, vb = spec['lattice_guess']                       # rough repeat vectors, e.g. [0, 29] and [26, 14.5]
A = peak(round(va[0] * 10), round(va[1] * 10)) / 10
Bv = peak(round(vb[0] * 10), round(vb[1] * 10)) / 10
dist = nd.distance_transform_edt(gridm == 0)
I, J = np.meshgrid(np.arange(-40, 40), np.arange(-40, 45)); I, J = I.ravel(), J.ravel()
best = None
for u in np.linspace(0, 1, 40, endpoint=False):
    for v in np.linspace(0, 1, 40, endpoint=False):
        o = u * A + v * Bv
        P = o + np.outer(I, A) + np.outer(J, Bv)
        ok = (P[:, 0] > x0 + 10) & (P[:, 0] < x1 - 10) & (P[:, 1] > y0 + 10) & (P[:, 1] < y1 - 10)
        s = dist[P[ok, 1].round().astype(int), P[ok, 0].round().astype(int)].mean()
        if best is None or s > best[0]: best = (s, o)
O = best[1]
json.dump({'a': A.tolist(), 'b': Bv.tolist(), 'o': O.tolist()}, open(f'{work}/lattice.json', 'w'))

# every hex whose centre falls on the map (a little beyond the edges, so edge hexes are whole)
hexes = []
for i in range(-60, 60):
    for j in range(-10, 60):
        x, y = O + i * A + j * Bv
        if not (x0 - 20 <= x < x1 + 20 and y0 - 20 <= y < y1 + 20): continue
        xi, yi = int(np.clip(round(x), x0, x1 - 1)), int(np.clip(round(y), y0, y1 - 1))
        land = float(1 - sea[max(y0, yi - 6):yi + 7, max(x0, xi - 6):xi + 7].mean())
        hexes.append(dict(i=i, j=j, x=float(x), y=float(y), terr=int(terr[yi, xi]), land=land))
json.dump(hexes, open(f'{work}/hexes.json', 'w'))

# rivers: thin dark lines inside the land, away from borders and coasts
coast = cv2.dilate((cv2.Canny(sea.astype(np.uint8) * 255, 50, 150) > 0).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
thick_d = cv2.dilate(thick.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
inside = np.zeros_like(dark); inside[y0 + 3:y1 - 3, x0 + 3:x1 - 3] = True
riv = (g < spec.get('river_dark', 100)) & ~thick_d & ~coast & ~sea & inside
lab, n = nd.label(riv, structure=np.ones((3, 3)))
sizes = nd.sum(np.ones_like(lab), lab, range(1, n + 1))
keep = np.isin(lab, 1 + np.nonzero(sizes >= spec.get('river_min', 12))[0])
np.save(f'{work}/rivers.npy', keep)
print('lattice', A.round(3), Bv.round(3), O.round(2), '| hexes', len(hexes), '| territories', n, '| river px', int(keep.sum()))

# ---- rivers as paths: thin to a centre line, trace, bridge small gaps, run mouths to the coast ----
def thin(m):
    """Zhang-Suen thinning to a one-pixel skeleton."""
    m = m.astype(np.uint8).copy()
    while True:
        changed = False
        for step in (0, 1):
            P = np.pad(m, 1)
            n = [P[:-2, 1:-1], P[:-2, 2:], P[1:-1, 2:], P[2:, 2:], P[2:, 1:-1], P[2:, :-2], P[1:-1, :-2], P[:-2, :-2]]  # p2..p9
            Bn = sum(n)
            An = sum(((n[k] == 0) & (n[(k + 1) % 8] == 1)).astype(np.uint8) for k in range(8))
            if step == 0: c = (n[0] * n[2] * n[4] == 0) & (n[2] * n[4] * n[6] == 0)
            else: c = (n[0] * n[2] * n[6] == 0) & (n[0] * n[4] * n[6] == 0)
            rm = (m == 1) & (Bn >= 2) & (Bn <= 6) & (An == 1) & c
            if rm.any(): m[rm] = 0; changed = True
        if not changed: return m.astype(bool)

# close small breaks before thinning (old labels and symbols interrupted some rivers)
rk = cv2.morphologyEx(keep.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (spec.get('river_close', 5),) * 2))
sk = thin(rk > 0)
# the skeleton as a graph: a node per pixel, an edge per 8-neighbour (diagonals only where no
# orthogonal step already joins them), smoothed so the strokes don't look pixel-stepped
pts = list(zip(*np.nonzero(sk)))
index = {p: k for k, p in enumerate(pts)}
edges = set()
for (y, x), k in index.items():
    for dy, dx in ((0, 1), (1, 0), (1, 1), (1, -1)):
        q = (y + dy, x + dx)
        if q not in index: continue
        if dy and dx and ((y + dy, x) in index or (y, x + dx) in index): continue
        edges.add((k, index[q]))
adj = [[] for _ in pts]
for a, b in edges: adj[a].append(b); adj[b].append(a)
P = np.array([(x, y) for y, x in pts], float)
for _ in range(spec.get('river_smooth', 4)):
    Q = P.copy()
    for k, nb in enumerate(adj):
        if len(nb) == 2: Q[k] = 0.5 * P[k] + 0.25 * (P[nb[0]] + P[nb[1]])
    P = Q
# loose ends: bridge to another river close ahead, or run out to the coast when near it
comp = np.full(len(pts), -1)
c = 0
for k in range(len(pts)):
    if comp[k] >= 0: continue
    stack = [k]; comp[k] = c
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if comp[v] < 0: comp[v] = c; stack.append(v)
    c += 1
sea_edge = np.argwhere(cv2.Canny(sea.astype(np.uint8) * 255, 50, 150) > 0)[:, ::-1].astype(float)
extra_nodes = []
for k, nb in enumerate(adj):
    if len(nb) != 1: continue
    # direction: from a few steps inside the river out to this end
    prev, cur = k, nb[0]
    for _ in range(4):
        nxt = [v for v in adj[cur] if v != prev]
        if len(nxt) != 1: break
        prev, cur = cur, nxt[0]
    d = P[k] - P[cur]; d /= (np.linalg.norm(d) or 1)
    v = P - P[k]; dist = np.linalg.norm(v, axis=1)
    cand = np.nonzero((comp != comp[k]) & (dist < spec.get('river_bridge', 10)) & ((v @ d) > 0))[0]
    if len(cand):
        edges.add((k, int(cand[dist[cand].argmin()]))); continue
    if len(sea_edge):
        v = sea_edge - P[k]; dist = np.linalg.norm(v, axis=1); j = dist.argmin()
        if dist[j] < spec.get('river_to_coast', 9) and (v[j] @ d) > 0:
            extra_nodes.append(sea_edge[j].tolist()); edges.add((k, len(pts) + len(extra_nodes) - 1))
nodes = P.round(2).tolist() + extra_nodes
# drop specks: components of fewer than river_min_nodes pixels
sizes = np.bincount(comp)
keepn = set(np.nonzero(sizes[comp] >= spec.get('river_min_nodes', 10))[0].tolist()) | set(range(len(pts), len(nodes)))
edges = [list(e) for e in edges if e[0] in keepn and e[1] in keepn]
json.dump({'nodes': nodes, 'edges': edges}, open(f'{work}/rivers.json', 'w'))
print('river nodes', len(nodes), '| edges', len(edges), '| components', c)
