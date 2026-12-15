#!/usr/bin/env python3
"""Prototype world generator for the Charted World (invented geography).

Earth-sized sphere (circumference 24,900 mi), four inhabited continents plus a
polar cap, built with fractal noise on the sphere so nothing seams or distorts
at the poles. Usage: worldgen.py OUTDIR [SEED]
"""
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt

W, H = 2400, 1200
MILES_PER_DEG = 24900 / 360.0

# (name, lat, lon, radius_deg, strength)
CONTINENTS = [
    ("Cold West",   52, -50, 17, 1.0),
    ("Middle Sea",  34,  18, 21, 1.0),
    ("Wide East",   40, 118, 25, 1.0),
    ("Green South", -22, -78, 22, 1.0),
]
# inland sea carved out of the Middle Sea continent
SEAS = [("Middle Sea water", 36, 20, 8.0)]
# island chains: (lat, lon, radius_deg, count)
ISLANDS = [(-10, -140, 14, 9), (30, -120, 10, 6), (-40, 60, 12, 5)]
POLE_LAT = 76  # polar landmass (buried Ys-Morath) north of this latitude


def unit(lat, lon):
    la, lo = np.radians(lat), np.radians(lon)
    return np.stack([np.cos(la) * np.cos(lo), np.cos(la) * np.sin(lo), np.sin(la)], -1)


def sphere_noise(P, rng, octaves=7, base_freq=1.6, gain=0.52, ridged=False):
    out = np.zeros(P.shape[:-1])
    amp, f, tot = 1.0, base_freq, 0.0
    for _ in range(octaves):
        n = np.zeros_like(out)
        for _ in range(24):
            d = rng.normal(size=3)
            d /= np.linalg.norm(d)
            n += np.sin(f * 2 * np.pi * (P @ d) + rng.uniform(0, 2 * np.pi))
        n /= np.sqrt(24 / 2)
        if ridged:
            n = 1 - np.abs(n)
        out += amp * n
        tot += amp
        amp *= gain
        f *= 2.05
    return out / tot


def angdist(P, lat, lon):
    c = unit(lat, lon)
    return np.degrees(np.arccos(np.clip(P @ c, -1, 1)))


def main(outdir, seed=7):
    rng = np.random.default_rng(seed)
    os.makedirs(outdir, exist_ok=True)
    lat = np.linspace(90, -90, H)[:, None] * np.ones((1, W))
    lon = np.linspace(-180, 180, W)[None, :] * np.ones((H, 1))
    P = unit(lat, lon)

    n1 = sphere_noise(P, rng, base_freq=1.4)
    n2 = sphere_noise(P, rng, base_freq=3.0, octaves=6)

    score = np.full((H, W), -1.0)
    spine = np.zeros((H, W))
    for name, la, lo, r, s in CONTINENTS:
        d = angdist(P, la, lo) / r
        # warp distance with noise so coasts are ragged, not round
        dd = d * (1 + 0.38 * n2) + 0.22 * n1
        blob = np.clip(1.0 - dd, 0, None)
        blob = np.where(blob < 0.06, -0.4, blob)
        score = np.maximum(score, blob)
        spine = np.maximum(spine, np.clip(1 - np.abs(d - 0.45) * 2.2, 0, 1) * (d < 1.1))
    for la, lo, r, count in ISLANDS:
        for _ in range(count):
            clat = la + rng.uniform(-r, r) * 0.7
            clon = lo + rng.uniform(-r, r)
            rr = rng.uniform(1.2, 3.2)
            d = angdist(P, clat, clon) / rr
            dd = d * (1 + 0.5 * n2)
            score = np.maximum(score, np.where(1.1 - dd < 0.05, -0.4, 1.1 - dd))
    # polar landmass
    d = angdist(P, 79, -48) / 17.0
    dd = d * (1 + 0.4 * n2) + 0.2 * n1
    score = np.maximum(score, np.where(1.0 - dd < 0.05, -0.4, (1.0 - dd) * 1.05))
    d = angdist(P, -79, 70) / 18.0
    dd = d * (1 + 0.4 * n2) + 0.2 * n1
    score = np.maximum(score, np.where(1.0 - dd < 0.05, -0.4, (1.0 - dd) * 1.05))  # southern ice continent
    score = np.maximum(score, np.where(lat < -88, 0.3, -0.4))
    score = np.maximum(score, np.where(lat > 86, np.clip((lat - 86) / 4.0, 0, 1) + 0.1, -0.4))  # the pole itself
    # inland seas
    for name, la, lo, r in SEAS:
        d = angdist(P, la, lo) / r
        dd = d * (1 + 0.45 * n2)
        score -= np.clip(1.2 - dd, 0, None) * 1.6

    n3 = sphere_noise(P, rng, base_freq=9.0, octaves=5, gain=0.55)
    score = score + 0.04 * n2 + 0.06 * n3
    sea_level = 0.10
    land = score > sea_level

    # elevation: distance inland plus ridged mountain belts along continent spines
    inland = distance_transform_edt(land)
    inland = inland / (inland.max() + 1e-9)
    ridge = sphere_noise(P, rng, base_freq=2.2, octaves=6, ridged=True)
    elev = np.where(land, 0.15 + 0.9 * np.clip(score - sea_level, 0, 1) + 0.55 * spine * ridge ** 2, -0.3)
    elev = gaussian_filter(elev, 1.2)
    mountain = land & (elev > np.percentile(elev[land], 90))

    # climate
    absl = np.abs(lat)
    temp = 1 - (absl / 90.0) ** 1.4 - 0.12 * np.clip(elev, 0, None) + 0.07 * n1 + 0.04 * n2
    # moisture: near ocean is wet, equator and mid-lats wetter, subtropics dry, rain shadow ignored
    ocean_dist = distance_transform_edt(land) * (360.0 / W) * MILES_PER_DEG  # miles to coast
    belt = 0.62 + 0.38 * np.cos(np.radians(absl) * 6.0)
    coastal = np.exp(-ocean_dist / 800.0)
    moist = 0.12 + 0.6 * belt * (0.35 + 0.65 * coastal) + 0.2 * coastal + 0.12 * n1
    moist = gaussian_filter(moist, 3)

    img = np.zeros((H, W, 3), np.uint8)
    deep = np.array([18, 38, 68]); shallow = np.array([40, 82, 116])
    near = distance_transform_edt(~land) / 14.0
    t = np.clip(near, 0, 1)[..., None]
    img[:] = (shallow * (1 - t) + deep * t).astype(np.uint8)

    def paint(mask, rgb):
        img[mask] = rgb

    L = land
    paint(L, (96, 130, 70))  # default so no land is left unpainted
    paint(L & (temp > 0.7) & (moist > 0.5), (30, 110, 52))    # jungle
    paint(L & (temp > 0.55) & (temp <= 0.75) & (moist > 0.42), (62, 128, 62))   # forest
    paint(L & (temp > 0.55) & (moist <= 0.42) & (moist > 0.30), (150, 160, 78)) # grass/steppe
    paint(L & (temp > 0.4) & (moist <= 0.30), (206, 184, 118))   # desert
    paint(L & (temp > 0.55) & (moist <= 0.30), (206, 184, 118))
    paint(L & (temp <= 0.55) & (temp > 0.3), (74, 112, 76))     # boreal/cool forest
    paint(L & (temp <= 0.3) & (temp > 0.10), (150, 150, 140))   # tundra
    paint(L & (temp <= 0.10), (236, 240, 245))                  # ice
    # catch-all for mid cases
    paint(mountain, (118, 110, 104))
    paint(L & mountain & (temp < 0.3), (225, 228, 232))
    paint(lat > 84, (236, 240, 245))
    paint(L & (lat > 72) & (elev > 0.55), (236, 240, 245))  # buried Ys-Morath under the ice
    paint(lat < -76, (236, 240, 245))
    paint(L & (lat < -68) & (elev > 0.45), (236, 240, 245))

    # hillshade (light from the north-west)
    gy, gx = np.gradient(elev)
    shade = np.clip(0.5 + 9.0 * (gx * 0.7 + gy * 0.7), 0.7, 1.25)
    sh = np.where(land, shade, 1.0)[..., None]
    img = np.clip(img * sh, 0, 255).astype(np.uint8)

    # rivers: priority-flood drainage on a half-resolution grid
    import heapq
    hh, ww = H // 2, W // 2
    e = elev[::2, ::2].copy(); lm = land[::2, ::2]
    e = e + np.random.default_rng(1).uniform(0, 1e-4, e.shape)  # break ties
    filled = np.full(e.shape, np.inf); recv = -np.ones(e.shape, int).ravel()
    heap = []
    for y in range(hh):
        for x in range(ww):
            if not lm[y, x]:
                filled[y, x] = e[y, x]; heapq.heappush(heap, (e[y, x], y, x))
    seen = ~lm
    while heap:
        z, y, x = heapq.heappop(heap)
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            ny, nx = y + dy, (x + dx) % ww
            if 0 <= ny < hh and not seen[ny, nx]:
                seen[ny, nx] = True
                filled[ny, nx] = max(e[ny, nx], z + 1e-5)
                recv[ny * ww + nx] = y * ww + x
                heapq.heappush(heap, (filled[ny, nx], ny, nx))
    order = np.argsort(-filled.ravel())
    acc = np.where(lm.ravel(), 1.0, 0.0)
    rainfall = np.clip(moist[::2, ::2].ravel(), 0.05, 1)
    acc = acc * rainfall
    for idx in order:
        r = recv[idx]
        if r >= 0 and lm.ravel()[idx]:
            acc[r] += acc[idx]
    acc = acc.reshape(hh, ww)
    thresh = np.percentile(acc[lm], 98.0)
    icem = ((lat > 72) & (elev > 0.55)) | (lat > 84) | (lat < -68)
    river = (acc > thresh) & lm & (temp[::2, ::2] > 0.12) & ~icem[::2, ::2]
    big = (acc > thresh * 6) & lm & ~icem[::2, ::2]
    from PIL import ImageDraw
    pil = Image.fromarray(img)
    px = pil.load()
    rv = np.kron(river, np.ones((2, 2), bool))
    bg = np.kron(big, np.ones((2, 2), bool))
    ys_, xs_ = np.nonzero(rv)
    for y, x in zip(ys_, xs_):
        px[int(x), int(y)] = (70, 130, 185)
    ys_, xs_ = np.nonzero(bg)
    for y, x in zip(ys_, xs_):
        for dx in (0, 1):
            px[min(int(x) + dx, W - 1), int(y)] = (70, 130, 185)
    # the great river of the Middle Sea continent: from the highlands by the inland sea,
    # south-east through the eastern desert to the sea, with a green floodplain and delta
    before = np.array(pil)
    dr = ImageDraw.Draw(pil)
    wp = [(1400, 368), (1404, 392), (1412, 412), (1424, 428), (1438, 440), (1452, 450), (1468, 458), (1484, 466), (1500, 474)]
    jr = np.random.default_rng(11)
    pts = [(x + jr.uniform(-3, 3), y + jr.uniform(-3, 3)) for x, y in wp]
    # smooth into many small segments
    dense = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        for t in np.linspace(0, 1, 12, endpoint=False):
            dense.append((x0 + (x1 - x0) * t + 2 * np.sin(t * 6 + x0), y0 + (y1 - y0) * t))
    dense.append(pts[-1])
    dr.line(dense, fill=(70, 150, 70), width=11, joint="curve")      # floodplain
    dr.line(dense, fill=(70, 130, 185), width=4, joint="curve")      # the river
    ex, ey = pts[-1]
    dr.ellipse((ex - 14, ey - 9, ex + 14, ey + 9), fill=(70, 150, 70))  # delta
    dr.line([(ex - 10, ey - 4), (ex + 8, ey + 6)], fill=(70, 130, 185), width=2)
    dr.line([(ex - 6, ey - 6), (ex + 12, ey - 1)], fill=(70, 130, 185), width=2)
    after = np.array(pil)
    keep = land[..., None] | (np.abs(after.astype(int) - before.astype(int)).sum(-1, keepdims=True) == 0)
    img = np.where(land[..., None], after, before).astype(np.uint8)
    Image.fromarray(img).save(os.path.join(outdir, "world_equirect.png"))

    # orthographic globe views
    def globe(clat, clon, name, size=900):
        ys, xs = np.mgrid[-1:1:size * 1j, -1:1:size * 1j]
        r2 = xs ** 2 + ys ** 2
        ok = r2 <= 1
        z = np.sqrt(np.clip(1 - r2, 0, 1))
        la0, lo0 = np.radians(clat), np.radians(clon)
        phi = np.arcsin(np.clip(z * np.sin(la0) + (-ys) * np.cos(la0), -1, 1))
        lam = lo0 + np.arctan2(xs, z * np.cos(la0) - (-ys) * np.sin(la0))
        la_d = np.degrees(phi); lo_d = (np.degrees(lam) + 180) % 360 - 180
        yi = np.clip(((90 - la_d) / 180 * (H - 1)).astype(int), 0, H - 1)
        xi = np.clip(((lo_d + 180) / 360 * (W - 1)).astype(int), 0, W - 1)
        out = np.zeros((size, size, 3), np.uint8)
        out[ok] = img[yi[ok], xi[ok]]
        Image.fromarray(out).save(os.path.join(outdir, name))

    globe(30, -30, "globe_west.png")
    globe(30, 90, "globe_east.png")
    globe(80, -45, "globe_north.png")
    globe(-80, 70, "globe_south.png")

    np.savez_compressed(os.path.join(outdir, "terrain.npz"), land=land, elev=elev, mountain=mountain, temp=temp, moist=moist)
    # report land stats
    cell_mi2 = (MILES_PER_DEG ** 2) * np.cos(np.radians(lat)) * (360 / W) * (180 / H)
    print("land fraction %.1f%%" % (100 * (cell_mi2 * land).sum() / cell_mi2.sum()))
    for name, la, lo, r, s in CONTINENTS:
        d = angdist(P, la, lo)
        m = land & (d < r * 1.15)
        print(f"{name}: ~{(cell_mi2 * m).sum() / 1e6:.1f} million sq mi")


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 7)
