#!/usr/bin/env python3
"""Extract the layout of a coloured city plan, for redraw_city.py.

    python3 extract_city.py <plan.png> <work dir> <spec.json>

The spec's "classes" give each colour of the source plan a class name and a prototype RGB
(e.g. "water": [151, 197, 227]). Every pixel takes the nearest prototype; ink pixels (the classes
listed in "ink") are then handed to the nearest non-ink class, so lines and lettering vanish into
the areas around them. Writes to the work dir:
  classes.png    the class index of every pixel (8-bit, at the spec's "work_scale"), smoothed
  walls.npy      the thick ink lines (city walls), as a mask at the same scale
  towers.json    the round towers on those walls: centres and radii, in work-scale pixels
Only where things are is taken from the plan; nothing of its artwork is copied.
"""
import json, sys
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd

Image.MAX_IMAGE_PIXELS = None


def main(plan, work, spec):
    k = spec.get('work_scale', 0.5)
    im = Image.open(plan).convert('RGB')
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    names = list(spec['classes']); P = np.array([spec['classes'][n] for n in names], np.float32)
    d = ((a[:, :, None, :] - P[None, None]) ** 2).sum(-1)
    cls = d.argmin(-1).astype(np.uint8)
    ink = np.isin(cls, [names.index(n) for n in spec['ink']])

    # walls: thick, very dark strokes (block outlines are thin and browner)
    black = (a.max(-1) < spec.get('wall_max', 60)).astype(np.uint8)
    r = max(1, round(spec.get('wall_min_width', 8) * k / 2))
    core = cv2.morphologyEx(black, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
    walls = cv2.dilate(core, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))) & black
    lab, n = nd.label(walls); sz = nd.sum(walls, lab, range(1, n + 1))
    walls = np.isin(lab, 1 + np.nonzero(sz > spec.get('wall_min_area', 400) * k * k)[0])
    np.save(f'{work}/walls.npy', walls)

    # towers: blobs much wider than the wall line
    R = max(2, round(spec.get('tower_radius', 14) * k))
    blob = cv2.morphologyEx(black, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * R - 1, 2 * R - 1)))
    lab, n = nd.label(blob)
    towers = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        m = lab[sl] == i; ar = m.sum()
        h, w = m.shape
        if ar < 0.5 * np.pi * R * R or max(h, w) > 4 * R: continue   # the castle, lettering
        cy, cx = nd.center_of_mass(m)
        towers.append([round(sl[1].start + cx, 1), round(sl[0].start + cy, 1), round(float(np.sqrt(ar / np.pi)), 1)])
    json.dump(towers, open(f'{work}/towers.json', 'w'))

    # hand ink to the nearest other class, then smooth the class map
    _, (iy, ix) = nd.distance_transform_edt(ink, return_indices=True)
    cls = cls[iy, ix]
    out = np.zeros_like(cls); best = np.full(cls.shape, -1.0, np.float32)
    ks = spec.get('smooth', 7)
    for c in np.unique(cls):
        v = cv2.GaussianBlur((cls == c).astype(np.float32), (ks, ks), 0)
        sel = v > best; out[sel] = c; best[sel] = v[sel]
    Image.fromarray(out).save(f'{work}/classes.png')
    json.dump({'names': names, 'size': [cls.shape[1], cls.shape[0]], 'work_scale': k}, open(f'{work}/classes.json', 'w'))
    print('classes', {n: int((out == i).sum()) for i, n in enumerate(names)}, 'towers', len(towers))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], json.load(open(sys.argv[3])))
