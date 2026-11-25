"""Whiten the (grey / off-white) photo backgrounds of product images so every tile
looks uniform. Reads public/images/products/*.jpg, writes in place.
Run after scripts/crop-assets.py."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "public/images/products")

# Photos whose background is a real scene (wood, machine, beige board) are left as-is.
SKIP = {"roller-lever", "guide-tooth", "projectile-scissors", "picking-shoe"}
TOL = {"picking-shoe": 58, "picking-shoe-set": 30, "brake-lining": 30, "feeder-opener-plate": 34}

def clean(path, tol):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    h, w, _ = a.shape
    # Smooth background estimate: heavy blur of the image, distance from it is small on flat bg.
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(axis=2))
    # Also accept pixels close to their blurred surroundings when bright (soft gradients).
    lum = a.mean(axis=2)
    cand = (dist < tol) | ((lum > 200) & (a.max(axis=2) - a.min(axis=2) < 18))
    cand = ndimage.binary_opening(cand, iterations=1)
    lab, _ = ndimage.label(cand)
    edge_labels = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgmask = np.isin(lab, list(edge_labels))
    # Feather edges.
    m = Image.fromarray((bgmask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
    m = np.asarray(m).astype(np.float32)[..., None] / 255.0
    out = a * (1 - m) + 255.0 * m
    # Pad to a consistent 4:3 canvas with white margin so objects sit centred.
    res = Image.fromarray(out.clip(0, 255).astype(np.uint8))
    return res, bgmask.mean()

if __name__ == "__main__":
    outdir = sys.argv[1] if len(sys.argv) > 1 else DIR
    for f in sorted(os.listdir(DIR)):
        name = f[:-4]
        if not f.endswith(".jpg") or name in SKIP:
            continue
        res, frac = clean(os.path.join(DIR, f), TOL.get(name, 26))
        res.save(os.path.join(outdir, f), quality=92)
        print(f"{name}: background {frac:.0%}")
