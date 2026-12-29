"""
Foreground cut-outs for the Destinations story (src/components/destinations/PlaceStory.tsx).

Each country's photograph is drawn twice: whole, behind the country's name, and
again in front of the name as a cut-out of its foreground, the same picture with
its sky made transparent. So the name sits in the sky and the land, the town or
the sea cuts into its lower part. This script makes those cut-outs.

    python scripts/destination-cutouts.py                    # all five
    python scripts/destination-cutouts.py italy              # one
    python scripts/destination-cutouts.py --debug=<folder>   # also writes visual checks there

Writes public/images/destinations/<slug>-land.webp (or the name the photograph's
entry gives, `out`): RGBA, the same pixel size as the source photograph, so the
page can lay both out with the same next/image `fill`, object-fit and
object-position and they always align. If a source
photograph is replaced, run this again (and check the skyline numbers it prints
against `skyline` in SCENES, src/components/destinations/story.ts). The site
keeps each resized picture for a month by its address (`minimumCacheTTL`,
next.config.mjs), so a cut-out that changes needs a new name, here and in
story.ts, or the one before it goes on being shown.

How a cut-out is made (OpenCV, numpy, Pillow):
  1. GrabCut at a working size, seeded with what is certainly sky (the top of
     the frame) and certainly ground (the foot of the frame) for each photograph,
     plus a color prior: pixels close to the sky's own colors are "probably sky".
     It starts from a fixed random state, so a photograph is always cut the
     same way, alone or with the others.
     Where haze, cloud or the sea has the colors of the land beside it (the
     hills beyond the Great Wall, the horizon off Cape Town), those seeds are
     not enough, and the skyline is traced by hand instead (`trace`): GrabCut
     then settles only the last few pixels on either side of the line, at full
     size and piece by piece along it, so each piece learns its own colors.
  2. The sky is the part of that result connected to the top edge; small specks
     of sky inside the land (gaps between leaves) are filled, specks of land in
     the sky (birds, haze) removed.
  3. At full size, a local color matte across the edge: each edge pixel is
     placed between the local sky color and the local ground color, which
     follows the photograph's own anti-aliasing, then a guided filter snaps the
     matte to the image's edges. The edge is pulled half a pixel into the
     ground and feathered by one pixel, so no rim of sky is carried in front of
     the name.
  4. Edge pixels are decontaminated (their sky share is removed from their
     color), so a part-transparent pixel never shows a pale fringe over the
     white name.
  5. The land takes the shade the page lays over the sky (`veil`). The page
     darkens each photograph a little so the white name reads on it (`shade` in
     story.ts), but the cut-out lies above that shade: left as it is, a hazy
     ridge would glow against the darker sky, and the bits of sky seen through a
     lantern or a railing would shine. So the cut-out carries the same shade
     along its skyline and comes out of it further down, where the foreground
     keeps its own light.
"""

from __future__ import annotations

import os
import sys

import cv2
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'public', 'images', 'destinations')

# The photographs. All places are fractions of the frame (x, y).
#   out           the cut-out's own name, once it has replaced an earlier one.
#   sky, ground   what is certainly sky and certainly ground, as polygons;
#                 everything between is decided by GrabCut.
#   sky_sample    where the sky's colors are read from.
#   heightfield   the background is only what lies above the first solid ground
#                 in each column.
#   trace         instead of these: the skyline drawn by hand, from the left
#                 edge to the right one, corner by corner.
#   solid, clear  with a trace: small places that are land, or sky, whatever
#                 their colors say.
#   veil          the shade on the land: how strong (the scene's `shade` in
#                 story.ts: change the two together), the height down to which
#                 it is whole, the height at which it is gone.
PHOTOS = {
    'switzerland': {
        'src': 'public/images/drive/switzerland-gstaad-meadow.jpg',
        'sky': [[(0, 0), (1, 0), (1, 0.33), (0, 0.33)]],
        'ground': [[(0, 0.565), (1, 0.565), (1, 1), (0, 1)]],
        'sky_sample': (0.0, 0.05, 1.0, 0.33),
        'veil': (0.12, 0.46, 0.56),
    },
    'italy': {
        'src': 'public/images/ac-venice.jpg',
        'sky': [
            [(0.035, 0), (1, 0), (1, 0.22), (0.035, 0.22)],
            [(0.035, 0.22), (0.2, 0.22), (0.2, 0.27), (0.035, 0.27)],
            [(0.3, 0.22), (0.5, 0.22), (0.5, 0.45), (0.3, 0.45)],
        ],
        # The canal and its foot; the palazzo down the left edge (its facade
        # from under its roof, then the wider block below). Its roof and the
        # finials on it are left to GrabCut, for the sky between them.
        'ground': [
            [(0, 0.7), (1, 0.7), (1, 1), (0, 1)],
            [(0, 0.14), (0.018, 0.14), (0.022, 0.16), (0.022, 0.38), (0, 0.38)],
            [(0, 0.385), (0.165, 0.385), (0.165, 0.7), (0, 0.7)],
        ],
        'sky_sample': (0.25, 0.02, 1.0, 0.5),
        'veil': (0.24, 0.48, 0.72),
    },
    'croatia': {
        'src': 'public/images/home/hotel-grand-park-rovinj-aerial.jpg',
        # Seen from the air, the name stands out at sea: the sky and the open
        # water up to the wooded island are the background, and the island's
        # tree line is the edge that cuts into the name. The open water is
        # read as one height field (the first land from the top of each
        # column), so the bays behind the nearer islands stay in front.
        # Background: the sky, the far coast on the horizon and the open water
        # down to just above the island.
        'sky': [
            [(0, 0), (1, 0), (1, 0.452), (0, 0.452)],
            [(0.02, 0.452), (0.17, 0.452), (0.17, 0.463), (0.02, 0.463)],
        ],
        'ground': [[(0, 0.6), (1, 0.6), (1, 1), (0, 1)]],
        'sky_sample': (0.0, 0.3, 1.0, 0.452),
        'heightfield': True,
        'veil': (0.1, 0.48, 0.6),
    },
    'southern-africa': {
        'src': 'public/images/drive/south-africa-cape-town-table-mountain-tall.jpg',
        'out': 'southern-africa-tall-land',
        # Devil's Peak, Table Mountain, Signal Hill, Lion's Head, and at the
        # right the sea, which is nearly the color of the sky above it: its
        # horizon is held straight by the strips below and above it.
        'trace': [
            (0, 0.4295), (0.054, 0.4057), (0.071, 0.4019), (0.079, 0.4043), (0.09, 0.4019), (0.0965, 0.397),
            (0.1005, 0.3984), (0.107, 0.3834), (0.111, 0.3813), (0.145, 0.3918), (0.16, 0.4047), (0.173, 0.4047),
            (0.19, 0.4117), (0.208, 0.4246), (0.2175, 0.4225), (0.2275, 0.4141), (0.239, 0.4148), (0.249, 0.3963),
            (0.278, 0.3918), (0.289, 0.3956), (0.42, 0.3946), (0.4885, 0.3886), (0.4925, 0.405), (0.504, 0.405),
            (0.51, 0.4096), (0.531, 0.4169), (0.5335, 0.4302), (0.5395, 0.4327), (0.546, 0.4407), (0.5555, 0.4411),
            (0.5625, 0.4477), (0.6135, 0.4285), (0.6345, 0.4292), (0.64, 0.4348), (0.683, 0.4435), (0.7055, 0.4159),
            (0.7165, 0.4085), (0.727, 0.4204), (0.7355, 0.4358), (0.7485, 0.4439), (0.781, 0.4575), (0.8135, 0.4757),
            (0.845, 0.49), (0.872, 0.4956), (1, 0.4956),
        ],
        'solid': [[(0.87, 0.4965), (1, 0.4965), (1, 0.5246), (0.87, 0.5246)]],
        'clear': [[(0.876, 0.4827), (1, 0.4827), (1, 0.4954), (0.876, 0.4954)]],
        'veil': (0.08, 0.4967, 0.5946),
    },
    'china': {
        'src': 'public/images/drive/china-great-wall-watchtower-sunset.jpg',
        # The far ridge with its watchtowers, pale in the haze at the right.
        'trace': [
            (0, 0.4185), (0.01, 0.4125), (0.02, 0.4115), (0.0568, 0.419), (0.062, 0.411), (0.0888, 0.385),
            (0.1243, 0.3615), (0.1246, 0.3485), (0.1355, 0.345), (0.141, 0.3455), (0.142, 0.3485), (0.16, 0.348),
            (0.188, 0.356), (0.196, 0.3605), (0.2135, 0.3865), (0.2157, 0.393), (0.2243, 0.3945), (0.2247, 0.3895),
            (0.2317, 0.3895), (0.2326, 0.3862), (0.2379, 0.386), (0.2383, 0.395), (0.2458, 0.3958), (0.2461, 0.4045),
            (0.2607, 0.408), (0.2962, 0.4045), (0.3068, 0.399), (0.3086, 0.3942), (0.3237, 0.382), (0.3263, 0.3755),
            (0.3371, 0.3685), (0.3373, 0.3608), (0.3487, 0.3612), (0.3491, 0.3684), (0.3636, 0.3704), (0.392, 0.365),
            (0.3991, 0.3678), (0.4098, 0.375), (0.4249, 0.397), (0.4328, 0.4038), (0.4391, 0.403), (0.4443, 0.3975),
            (0.4446, 0.3845), (0.4595, 0.3845), (0.4701, 0.381), (0.488, 0.37), (0.4882, 0.3598), (0.5013, 0.3602),
            (0.5017, 0.374), (0.5186, 0.381), (0.5266, 0.3904), (0.5417, 0.4005), (0.5604, 0.4064), (0.5834, 0.4096),
            (0.5994, 0.4077), (0.6136, 0.4117), (0.6152, 0.4115), (0.6155, 0.406), (0.6257, 0.4056), (0.626, 0.416),
            (0.6678, 0.433), (0.6775, 0.4282), (0.6917, 0.4151), (0.7231, 0.402), (0.7234, 0.393), (0.7329, 0.3925),
            (0.7333, 0.403), (0.7593, 0.419), (0.7939, 0.423), (0.8241, 0.4354), (0.833, 0.4297), (0.8685, 0.426),
            (0.8698, 0.419), (0.8788, 0.419), (0.8796, 0.4265), (0.9004, 0.4389), (0.9279, 0.4482), (0.9501, 0.4455),
            (0.9714, 0.455), (0.9821, 0.4642), (1, 0.4676),
        ],
        # The sunlit side of a tower and the pale wall under a dark coping, both
        # as light as the sky behind them.
        'solid': [
            [(0.3466, 0.363), (0.3484, 0.3636), (0.3484, 0.372), (0.3466, 0.372)],
            [(0.1975, 0.3668), (0.2085, 0.3835), (0.207, 0.389), (0.196, 0.372)],
        ],
        'veil': (0.24, 0.46, 0.62),
    },
}

WORK = 1600  # long side for GrabCut
# A traced skyline: how far from the line GrabCut may still decide (a share of
# the width), and into how many pieces the line is cut for it.
BAND = 0.004
PIECES = 8
SHADE = (36, 26, 11)  # the page's shade, rgb(11 26 36), in OpenCV's order of colors


def load(path: str) -> np.ndarray:
    img = cv2.imdecode(np.fromfile(os.path.join(ROOT, path), dtype=np.uint8), cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f'cannot read {path}')
    return img


def poly_mask(shape, polys) -> np.ndarray:
    h, w = shape[:2]
    m = np.zeros((h, w), np.uint8)
    for poly in polys:
        pts = np.array([[round(x * (w - 1)), round(y * (h - 1))] for x, y in poly], np.int32)
        cv2.fillPoly(m, [pts], 1)
    return m.astype(bool)


def sky_likeness(lab: np.ndarray, sample: np.ndarray) -> np.ndarray:
    """Mahalanobis distance of each pixel's Lab color to the nearest of the sky sample's color clusters (three)."""
    pts = sample.reshape(-1, 3).astype(np.float32)
    if len(pts) > 60000:
        pts = pts[np.random.default_rng(1).choice(len(pts), 60000, replace=False)]
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5)
    _, labels, centers = cv2.kmeans(pts, 3, None, crit, 3, cv2.KMEANS_PP_CENTERS)
    best = np.full(lab.shape[:2], np.inf, np.float32)
    flat = lab.reshape(-1, 3).astype(np.float32)
    for k in range(len(centers)):
        cl = pts[labels.ravel() == k]
        if len(cl) < 50:
            continue
        cov = np.cov(cl.T) + np.eye(3) * 4.0
        inv = np.linalg.inv(cov)
        d = flat - centers[k]
        md = np.sqrt(np.einsum('ij,jk,ik->i', d, inv, d)).reshape(lab.shape[:2])
        best = np.minimum(best, md)
    return best


def grabcut(img: np.ndarray, cfg: dict) -> np.ndarray:
    """Binary sky mask (True = sky) at working size."""
    # k-means and GrabCut start from OpenCV's random state, and the cut follows
    # where they start (a bank of cloud can go either way). Fixed here, so a
    # photograph is always cut the same way, whichever photographs run with it.
    cv2.setRNGSeed(2)
    h, w = img.shape[:2]
    s = WORK / max(h, w)
    small = cv2.resize(img, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA)
    sh, sw = small.shape[:2]
    lab = cv2.cvtColor(small, cv2.COLOR_BGR2LAB)
    x0, y0, x1, y1 = cfg['sky_sample']
    sample = lab[int(y0 * sh) : int(y1 * sh), int(x0 * sw) : int(x1 * sw)]
    dist = sky_likeness(lab, sample)

    sky = poly_mask(small.shape, cfg['sky'])
    ground = poly_mask(small.shape, cfg['ground'])
    mask = np.full((sh, sw), cv2.GC_PR_FGD, np.uint8)
    mask[dist < 3.0] = cv2.GC_PR_BGD
    mask[sky] = cv2.GC_BGD
    mask[ground] = cv2.GC_FGD
    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(small, mask, None, bgd, fgd, 8, cv2.GC_INIT_WITH_MASK)
    is_sky = (mask == cv2.GC_BGD) | (mask == cv2.GC_PR_BGD)
    sky_mask = clean(is_sky, top_connected=True)
    if cfg.get('heightfield'):
        sky_mask = heightfield(sky_mask)
    return sky_mask


def ellipse(r: int) -> np.ndarray:
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))


def traced(img: np.ndarray, cfg: dict) -> np.ndarray:
    """Binary sky mask (True = sky) at full size, along a skyline drawn by hand."""
    cv2.setRNGSeed(2)
    h, w = img.shape[:2]
    line = cfg['trace']
    land = poly_mask(img.shape, [[*line, (1, 1), (0, 1)]])
    near = ellipse(round(BAND * w))
    mask = np.where(land, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
    mask[cv2.erode(land.astype(np.uint8), near) == 1] = cv2.GC_FGD
    mask[cv2.dilate(land.astype(np.uint8), near) == 0] = cv2.GC_BGD

    # Only the rows about the line: what is far from it would teach GrabCut
    # colors that never meet there.
    heights = [y for _, y in line]
    top = max(0, int((min(heights) - 0.05) * h))
    foot = min(h, int((max(heights) + 0.05) * h))
    sky = ~land
    step = w / PIECES
    for i in range(PIECES):
        a, b = round(i * step), round((i + 1) * step)
        # Each piece looks a little past its own ends, so neighbors agree.
        x0, x1 = max(0, a - round(step / 3)), min(w, b + round(step / 3))
        piece = mask[top:foot, x0:x1].copy()
        bgd = np.zeros((1, 65), np.float64)
        fgd = np.zeros((1, 65), np.float64)
        cv2.grabCut(img[top:foot, x0:x1].copy(), piece, None, bgd, fgd, 5, cv2.GC_INIT_WITH_MASK)
        is_sky = (piece == cv2.GC_BGD) | (piece == cv2.GC_PR_BGD)
        sky[top:foot, a:b] = is_sky[:, a - x0 : b - x0]
    sky &= ~poly_mask(img.shape, cfg.get('solid', []))
    sky |= poly_mask(img.shape, cfg.get('clear', []))
    return clean(sky, top_connected=True)


def heightfield(sky: np.ndarray, run: int = 8) -> np.ndarray:
    """Background is only what lies above the first solid ground in each column."""
    h, w = sky.shape
    ground = (~sky).astype(np.uint8)
    # A column's ground starts where `run` ground pixels follow one another.
    solid = cv2.erode(ground, np.ones((run, 1), np.uint8), anchor=(0, 0)).astype(bool)
    first = np.where(solid.any(axis=0), np.argmax(solid, axis=0), h)
    # Smooth single-column spikes (a mast, a gull) without rounding real shapes.
    first = cv2.medianBlur(first.astype(np.float32).reshape(1, -1), 5).ravel().astype(int)
    rows = np.arange(h)[:, None]
    return rows < first[None, :]


def clean(is_sky: np.ndarray, top_connected: bool) -> np.ndarray:
    h, w = is_sky.shape
    sky = is_sky.astype(np.uint8)
    # The sky is what is connected to the top edge.
    n, lab, stats, _ = cv2.connectedComponentsWithStats(sky, connectivity=4)
    keep = np.zeros(n, bool)
    if top_connected:
        keep[np.unique(lab[0, :])] = True
        keep[0] = False
    out = keep[lab]
    # Specks of land floating in the sky (birds, haze) are sky: any small
    # ground component that touches neither the foot of the frame nor a side
    # below the top 40% of it.
    ground = (~out).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(ground, connectivity=4)
    area_min = h * w * 0.0004
    for k in range(1, n):
        x, y, bw, bh, area = stats[k]
        touches = (y + bh >= h - 1) or ((x == 0 or x + bw >= w - 1) and y + bh > h * 0.4)
        if not touches and area < area_min * 6:
            out[lab == k] = True
    return out


def box(a: np.ndarray, r: int) -> np.ndarray:
    return cv2.boxFilter(a, -1, (2 * r + 1, 2 * r + 1), normalize=True, borderType=cv2.BORDER_REFLECT)


def guided(guide: np.ndarray, src: np.ndarray, r: int, eps: float) -> np.ndarray:
    """He et al.'s guided filter with a color guide (float32, 0..1)."""
    I = guide
    p = src
    mean_p = box(p, r)
    mean_I = [box(I[..., c], r) for c in range(3)]
    cov_Ip = [box(I[..., c] * p, r) - mean_I[c] * mean_p for c in range(3)]
    var = np.empty(I.shape[:2] + (3, 3), np.float32)
    for i in range(3):
        for j in range(i, 3):
            v = box(I[..., i] * I[..., j], r) - mean_I[i] * mean_I[j]
            var[..., i, j] = v
            var[..., j, i] = v
    var += np.eye(3, dtype=np.float32) * eps
    inv = np.linalg.inv(var)
    cov = np.stack(cov_Ip, -1)[..., None]
    a = (inv @ cov)[..., 0]
    b = mean_p - (a * np.stack(mean_I, -1)).sum(-1)
    mean_a = np.stack([box(a[..., c], r) for c in range(3)], -1)
    mean_b = box(b, r)
    return (mean_a * I).sum(-1) + mean_b


def refine(img: np.ndarray, sky: np.ndarray, cfg: dict) -> tuple[np.ndarray, np.ndarray]:
    """Full-size alpha (1 = ground) and decontaminated colors."""
    h, w = img.shape[:2]
    ground = cv2.resize((~sky).astype(np.float32), (w, h), interpolation=cv2.INTER_LINEAR) > 0.5

    # The band either side of the edge in which the matte is worked out.
    band_r = max(6, round(max(h, w) / WORK * 3))
    # A traced edge is found at full size and right to a pixel or two, so the
    # land is certain from three pixels in: a sunlit wall as pale as the sky
    # behind it must not turn half transparent.
    inner_r = 3 if 'trace' in cfg else band_r
    g8 = ground.astype(np.uint8)
    solid = poly_mask(img.shape, cfg.get('solid', []))
    clear = poly_mask(img.shape, cfg.get('clear', []))
    inner_full = (cv2.erode(g8, ellipse(inner_r)).astype(bool) | solid) & ~clear  # certainly ground
    outer_full = (~cv2.dilate(g8, ellipse(band_r)).astype(bool) | clear) & ~solid  # certainly sky
    band_full = ~(inner_full | outer_full)

    # Work only on the rows the edge crosses (with room for the filters).
    rr = band_r * 3
    rows = np.where(band_full.any(axis=1))[0]
    top = max(0, int(rows.min()) - 4 * rr)
    bot = min(h, int(rows.max()) + 4 * rr + 1)
    alpha_full = np.where(ground, 1.0, 0.0).astype(np.float32)
    rgb_full = img.copy()
    a_crop, rgb_crop = matte(img[top:bot], inner_full[top:bot], outer_full[top:bot], ground[top:bot], rr)
    alpha_full[top:bot] = a_crop
    rgb_full[top:bot] = rgb_crop
    return alpha_full, rgb_full


def matte(img: np.ndarray, inner: np.ndarray, outer: np.ndarray, ground: np.ndarray, rr: int):
    f = img.astype(np.float32) / 255.0

    def local_mean(sel: np.ndarray) -> np.ndarray:
        wsel = sel.astype(np.float32)
        num = np.stack([cv2.GaussianBlur(f[..., c] * wsel, (0, 0), rr) for c in range(3)], -1)
        den = cv2.GaussianBlur(wsel, (0, 0), rr)[..., None]
        return num / np.maximum(den, 1e-4)

    F = local_mean(inner)
    S = local_mean(outer)
    d = F - S
    denom = (d * d).sum(-1)
    a = ((f - S) * d).sum(-1) / np.maximum(denom, 1e-4)
    a = np.clip(a, 0, 1)
    # Where ground and sky are too alike in color, trust the segmentation.
    weak = denom < 0.004
    a[weak] = ground[weak].astype(np.float32)
    alpha = np.where(inner, 1.0, np.where(outer, 0.0, a)).astype(np.float32)

    # Snap to the image's edges, then keep the edge to about a pixel.
    alpha = guided(f, alpha, r=2, eps=1e-4)
    alpha = np.clip(alpha, 0, 1)
    # Pull the edge half a pixel into the ground, then a 1px feather.
    alpha = np.clip((alpha - 0.5) * 2.2 + 0.5 - 0.12, 0, 1)
    alpha = cv2.GaussianBlur(alpha, (0, 0), 0.6)
    alpha[inner] = 1.0
    alpha[outer] = 0.0

    # Decontaminate: remove the sky's share from part-transparent pixels.
    A = alpha[..., None]
    pure = np.where(A > 0.25, (f - (1 - A) * S) / np.maximum(A, 1e-3), F)
    pure = np.clip(pure, 0, 1)
    rgb = np.where((A > 0.0) & (A < 0.995), pure, f)
    # Below fully transparent pixels, carry the ground color outward so no
    # resampler can pull sky into the edge.
    rgb = np.where(A <= 0.0, F, rgb)
    return alpha, (rgb * 255 + 0.5).astype(np.uint8)


def veiled(rgb: np.ndarray, strength: float, whole: float, gone: float) -> np.ndarray:
    """The land in the page's shade: `strength` down to the height `whole`, none from the height `gone`."""
    y = (np.arange(rgb.shape[0]) + 0.5) / rgb.shape[0]
    a = (strength * np.clip((gone - y) / (gone - whole), 0, 1)).astype(np.float32)[:, None, None]
    return (rgb * (1 - a) + np.array(SHADE, np.float32) * a + 0.5).astype(np.uint8)


def skyline(alpha: np.ndarray, x0=0.0, x1=1.0) -> dict:
    h, w = alpha.shape
    cols = alpha[:, int(x0 * w) : int(x1 * w)] > 0.5
    first = np.argmax(cols, axis=0).astype(np.float32)
    first[~cols.any(axis=0)] = h
    y = first / h
    return {
        'median': round(float(np.median(y)), 4),
        'min': round(float(y.min()), 4),
        'p90': round(float(np.percentile(y, 90)), 4),
        'max': round(float(y.max()), 4),
    }


def debug_views(slug: str, img: np.ndarray, alpha: np.ndarray, rgb: np.ndarray, DEBUG_DIR: str) -> None:
    os.makedirs(DEBUG_DIR, exist_ok=True)
    h, w = img.shape[:2]
    # 1. The edge drawn on the photograph.
    edge = cv2.Canny((alpha > 0.5).astype(np.uint8) * 255, 50, 150)
    over = img.copy()
    over[cv2.dilate(edge, np.ones((3, 3), np.uint8)) > 0] = (0, 0, 255)
    s = 1600 / max(h, w)
    cv2.imencode('.jpg', cv2.resize(over, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA))[1].tofile(
        os.path.join(DEBUG_DIR, f'{slug}-edge.jpg')
    )
    # 2. The cut-out over white and over a saturated red, to show any halo.
    for name, col in (('white', (255, 255, 255)), ('red', (40, 40, 220))):
        bg = np.empty_like(img)
        bg[:] = col
        comp = (rgb.astype(np.float32) * alpha[..., None] + bg.astype(np.float32) * (1 - alpha[..., None])).astype(np.uint8)
        cv2.imencode('.jpg', cv2.resize(comp, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA))[1].tofile(
            os.path.join(DEBUG_DIR, f'{slug}-on-{name}.jpg')
        )


def run(slug: str, debug: str | None) -> None:
    cfg = PHOTOS[slug]
    img = load(cfg['src'])
    h, w = img.shape[:2]
    sky = traced(img, cfg) if 'trace' in cfg else grabcut(img, cfg)
    alpha, rgb = refine(img, sky, cfg)
    rgb = veiled(rgb, *cfg['veil'])
    rgba = np.dstack([cv2.cvtColor(rgb, cv2.COLOR_BGR2RGB), (alpha * 255 + 0.5).astype(np.uint8)])
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, cfg.get('out', f'{slug}-land') + '.webp')
    Image.fromarray(rgba, 'RGBA').save(out, 'WEBP', quality=86, method=6, alpha_quality=100)
    size = os.path.getsize(out)
    lines = {
        'whole': skyline(alpha),
        'center': skyline(alpha, 0.2, 0.8),
        'middle': skyline(alpha, 0.33, 0.67),
    }
    print(f'{slug}: {w}x{h} -> {os.path.relpath(out, ROOT)} ({size // 1024} KB)')
    for k, v in lines.items():
        print(f'  skyline {k:6s} {v}')
    if debug:
        debug_views(slug, img, alpha, rgb, debug)


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dbg = next((a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith('--debug=')), None)
    for name in args or list(PHOTOS):
        run(name, dbg)
